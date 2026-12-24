// Lightweight checks for the built site. No packages needed: Node 22+ and Chrome.
//
//   bundle exec jekyll build && node tests/check-site.mjs
//
// Errors are things a visitor would call broken, and fail the run. Warnings are
// advice and never fail it. Nothing here depends on colours, wording, class
// names or the number of pages, so the design is free to change.

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const site = resolve(process.argv[2] ?? join(root, '_site'));
const base = readFileSync(join(root, '_config.yml'), 'utf8').match(/^baseurl:\s*["']?([^"'\s#]*)/m)?.[1] ?? '';

const VIEWPORTS = [[360, 740], [820, 1180], [1440, 900]];
const THEMES = ['dark', 'light'];
const TIME_LIMIT = 120_000;

const errors = new Set();
const warnings = new Set();

// --- Serve the built site the way GitHub Pages does -------------------------

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.pdf': 'application/pdf', '.woff2': 'font/woff2' };

const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file = path.startsWith(`${base}/`) ? join(site, path.slice(base.length)) : '';
  if (file && path.endsWith('/')) file = join(file, 'index.html');
  if (!file.startsWith(site) || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(path === '/favicon.ico' ? 204 : 404).end();
    return;
  }
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});

const findPages = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
  const path = join(folder, entry.name);
  if (entry.isDirectory()) return findPages(path);
  return entry.name.endsWith('.html') ? [`/${relative(site, path).replaceAll('\\', '/').replace(/(^|\/)index\.html$/, '$1')}`] : [];
});

// --- Minimal Chrome driver ----------------------------------------------------

const chromePath = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((path) => path && existsSync(path));

const startChrome = async (profile) => {
  const chrome = spawn(chromePath, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--disable-extensions', '--hide-scrollbars',
    ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((done, fail) => {
    let output = '';
    chrome.once('exit', () => fail(new Error(`Chrome did not start:\n${output}`)));
    chrome.stderr.on('data', (chunk) => {
      output += chunk;
      const match = output.match(/ws:\/\/\S+/);
      if (match) done(match[0]);
    });
  });
  const targets = await (await fetch(`http://127.0.0.1:${new URL(endpoint).port}/json`)).json();
  const socket = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await new Promise((done) => { socket.onopen = done; });

  const pending = new Map();
  const listeners = new Map();
  let lastId = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) pending.get(message.id)(message);
    else listeners.get(message.method)?.(message.params);
  };
  const send = (method, params = {}) => new Promise((done, fail) => {
    pending.set(++lastId, ({ result, error }) => (error ? fail(new Error(`${method}: ${error.message}`)) : done(result)));
    socket.send(JSON.stringify({ id: lastId, method, params }));
  });
  const run = async (fn, ...args) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', {
      expression: `(${fn})(...${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  return { chrome, send, run, on: (event, listener) => listeners.set(event, listener) };
};

// --- Checks that run inside the page --------------------------------------------

const checkContent = async () => {
  const found = [];
  if (!document.title.trim()) found.push('the page has no title');
  if (!document.querySelector('h1')) found.push('the page has no main heading (h1)');
  document.querySelectorAll('img:not([alt])').forEach((image) => found.push(`image has no alt attribute: ${image.src}`));

  const text = document.body.cloneNode(true);
  text.querySelectorAll('script, style, pre, code').forEach((element) => element.remove());
  const template = text.textContent.match(/\{\{.*?\}\}|\{%.*?%\}/);
  if (template) found.push(`unprocessed template code: ${template[0]}`);

  const links = new Set([...document.querySelectorAll('a[href]')].map((link) => link.href).filter((href) => href.startsWith(location.origin)));
  await Promise.all([...links].map(async (href) => {
    const url = new URL(href);
    const response = await fetch(url.pathname);
    if (!response.ok) return found.push(`broken link: ${url.pathname}`);
    if (!url.hash || !response.headers.get('content-type').includes('html')) return undefined;
    const target = url.pathname === location.pathname ? document : new DOMParser().parseFromString(await response.text(), 'text/html');
    return target.getElementById(decodeURIComponent(url.hash.slice(1))) || found.push(`link to a missing section: ${url.pathname}${url.hash}`);
  }));
  return found;
};

// Brings hidden text into view, as scrolling would, and reports any that stays invisible.
const checkVisible = async () => {
  const isHidden = (element) => getComputedStyle(element).opacity === '0';
  const found = [];
  for (const element of [...document.querySelectorAll('main *')].filter((item) => item.textContent.trim() && isHidden(item))) {
    element.scrollIntoView({ block: 'center', behavior: 'instant' });
    for (let tries = 0; isHidden(element) && tries < 60; tries += 1) await new Promise((done) => { setTimeout(done, 50); });
    if (isHidden(element)) found.push(`text stays invisible after scrolling: "${element.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)}"`);
    if (found.length === 3) break;
  }
  return found;
};

const checkLayout = async (width) => {
  const result = { errors: [], warnings: [] };
  await document.fonts.ready;
  // Text in a closed section has a position but is not shown, so open them all to check it properly.
  document.querySelectorAll('details').forEach((section) => { section.open = true; });
  const pageWidth = Math.max(innerWidth, document.documentElement.scrollWidth);
  if (pageWidth > width + 1) result.errors.push(`page is ${pageWidth - width}px wider than the screen`);

  // What the browser paints behind a page that sets no background of its own.
  const probe = document.body.appendChild(document.createElement('i'));
  probe.style.backgroundColor = 'Canvas';
  const pageColour = getComputedStyle(probe).backgroundColor;
  probe.remove();

  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const flatten = (colours) => {
    canvas.clearRect(0, 0, 1, 1);
    colours.forEach((colour) => { canvas.fillStyle = colour; canvas.fillRect(0, 0, 1, 1); });
    return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  const luminance = (rgb) => {
    const [r, g, b] = rgb.map((value) => (value / 255 <= 0.03928 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const boxes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim().replace(/\s+/g, ' ');
    const element = walker.currentNode.parentElement;
    if (!text || element.closest('script, style, noscript')) continue;
    const ancestors = [];
    for (let node = element; node; node = node.parentElement) ancestors.push(node);
    const styles = ancestors.map((node) => getComputedStyle(node));
    const size = element.getBoundingClientRect();
    if (size.width < 2 || size.height < 2 || styles[0].visibility === 'hidden' || styles.some((style) => style.opacity === '0')) continue;

    const label = `"${text.slice(0, 30)}"`;
    const fontSize = parseFloat(styles[0].fontSize);
    if (fontSize < 12) result.warnings.push(`small text (${fontSize}px): ${label}`);

    if (!styles.some((style) => style.backgroundImage.includes('url('))) {
      const backgrounds = [pageColour, ...styles.map((style) => style.backgroundColor).reverse()];
      const [low, high] = [luminance(flatten(backgrounds)), luminance(flatten([...backgrounds, styles[0].color]))].sort((a, b) => a - b);
      const contrast = (high + 0.05) / (low + 0.05);
      const large = fontSize >= 24 || (fontSize >= 18.66 && Number(styles[0].fontWeight) >= 700);
      if (contrast < 3) result.errors.push(`unreadable text (contrast ${contrast.toFixed(1)}): ${label}`);
      else if (contrast < 4.5 && !large) result.warnings.push(`low contrast (${contrast.toFixed(1)}, aim for 4.5): ${label}`);
    }

    // Fixed bars and decorative graphics are allowed to sit on top of things.
    if (styles.some((style) => ['fixed', 'sticky'].includes(style.position)) || element.closest('[role="img"]')) continue;
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    for (const { left, right, top, bottom, height } of range.getClientRects()) {
      boxes.push({ element, label, left, right, top: top + height * 0.2, bottom: bottom - height * 0.2 });
    }
  }

  boxes.sort((a, b) => a.top - b.top);
  boxes.forEach((a, index) => {
    for (let next = index + 1; next < boxes.length && boxes[next].top < a.bottom; next += 1) {
      const b = boxes[next];
      const related = a.element.contains(b.element) || b.element.contains(a.element);
      if (!related && a.left < b.right - 1 && b.left < a.right - 1) result.errors.push(`text overlaps: ${a.label} and ${b.label}`);
    }
  });
  return result;
};

// Skipped automatically if a future design has no such buttons.
const checkMenu = () => {
  const button = document.querySelector('[data-nav-toggle]');
  if (!button?.getClientRects().length) return [];
  button.click();
  const opened = button.getAttribute('aria-expanded') === 'true';
  button.click();
  return opened && button.getAttribute('aria-expanded') === 'false' ? [] : ['the mobile menu button does not open and close the menu'];
};

const checkThemeButton = () => {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return [];
  const before = document.documentElement.dataset.theme;
  button.click();
  const changed = document.documentElement.dataset.theme !== before;
  button.click();
  localStorage.clear();
  return changed ? [] : ['the theme button does not change the theme'];
};

// --- Run --------------------------------------------------------------------------

if (!existsSync(join(site, 'index.html'))) {
  console.error(`No built site in ${site}. Run "bundle exec jekyll build" first.`);
  process.exit(1);
}
if (!chromePath) {
  console.error('Chrome was not found. Install it, or set CHROME_PATH to its location.');
  process.exit(1);
}

const started = Date.now();
const forwards = new Map(findPages(site).flatMap((path) => {
  const file = join(site, path.endsWith('/') ? `${path}index.html` : path);
  const target = readFileSync(file, 'utf8').match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
  return target ? [[path, target]] : [];
}));
const pages = findPages(site).filter((path) => !forwards.has(path)).sort();
forwards.forEach((target, path) => {
  if (!pages.some((page) => base + page === target)) errors.add(`${path}  forwards to a missing page: ${target}`);
});
pages.forEach((path) => {
  const html = readFileSync(join(site, path.endsWith('/') ? `${path}index.html` : path), 'utf8');
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const file = image && new URL(image, 'http://localhost').pathname.slice(base.length);
  if (!file || !existsSync(join(site, file))) errors.add(`${path}  preview image is missing: ${image ?? 'none set'}`);
});
const profile = mkdtempSync(join(tmpdir(), 'site-check-'));
await new Promise((done) => { server.listen(0, '127.0.0.1', done); });
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;

const finish = async (code) => {
  server.close();
  if (browser) {
    const closed = new Promise((done) => { browser.chrome.once('exit', done); });
    browser.chrome.kill();
    await closed;
  }
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { /* the system clears its temp folder */ }
  process.exit(code);
};
setTimeout(() => { console.error(`Stopped: not finished after ${TIME_LIMIT / 1000} seconds.`); finish(1); }, TIME_LIMIT).unref();

try {
  browser = await startChrome(profile);
  const { send, run, on } = browser;
  let page = '';
  let loaded;
  on('Page.loadEventFired', () => loaded?.());
  on('Runtime.exceptionThrown', ({ exceptionDetails }) => errors.add(`${page}  script error: ${(exceptionDetails.exception?.description ?? exceptionDetails.text).split('\n')[0]}`));
  on('Network.responseReceived', ({ response, type }) => {
    if (response.status < 400 || type === 'Document' || type === 'Fetch') return;
    errors.add(`${page}  missing file (${response.status}): ${response.url.replace(origin, '')}`);
  });
  for (const domain of ['Page', 'Runtime', 'Network']) await send(`${domain}.enable`);

  const open = async ([width, height], theme, motion) => {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 900 });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: motion }] });
    const load = new Promise((done) => { loaded = done; });
    await send('Page.navigate', { url: origin + base + page });
    await load;
  };

  for (page of pages) {
    const report = (list, found, where = '') => found.forEach((message) => list.add(`${page}${where}  ${message}`));

    await open(VIEWPORTS.at(-1), THEMES[0], 'no-preference');
    report(errors, await run(checkContent));
    report(errors, await run(checkVisible));
    report(errors, await run(checkThemeButton));

    for (const viewport of VIEWPORTS) {
      for (const theme of THEMES) {
        await open(viewport, theme, 'reduce');
        const layout = await run(checkLayout, viewport[0]);
        report(errors, layout.errors, ` [${viewport[0]}px ${theme}]`);
        report(warnings, layout.warnings);
      }
      report(errors, await run(checkMenu), ` [${viewport[0]}px]`);
    }
  }
} catch (error) {
  errors.add(`the checks could not finish: ${error.message}`);
}

const print = (title, list) => {
  if (!list.size) return;
  console.log(`\n${title} (${list.size})`);
  [...list].slice(0, 40).forEach((message) => console.log(`  ${message}`));
  if (list.size > 40) console.log(`  ...and ${list.size - 40} more`);
};
print('Warnings, for information only', warnings);
print('Errors', errors);
console.log(`\n${errors.size ? 'FAILED' : 'PASSED'}: ${pages.length} pages, ${VIEWPORTS.length} screen sizes, ${THEMES.length} themes in ${((Date.now() - started) / 1000).toFixed(1)}s`);
await finish(errors.size ? 1 : 0);
