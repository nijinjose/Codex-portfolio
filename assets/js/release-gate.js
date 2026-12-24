// Interactive demo for the "Release, hold or roll back?" article. All data is simulated.
(() => {
  'use strict';

  const gate = document.querySelector('[data-gate]');
  if (!gate) return;

  const find = (name) => gate.querySelector(`[data-gate-${name}]`);
  const track = gate.querySelector('.gate-track');
  const modes = gate.querySelectorAll('[data-gate-mode]');
  const presets = gate.querySelectorAll('[data-gate-model]');
  const limits = { overall: 0, group: 2, speed: 100, trial: 2 };
  const models = {
    average: { overall: -6, group: 9, speed: 70, trial: -4 },
    slow: { overall: -8, group: -4, speed: 140, trial: -6 },
    live: { overall: -6, group: -3, speed: 70, trial: 8 },
    ready: { overall: -6, group: -3, speed: 70, trial: -5 },
  };
  const checks = Object.fromEntries([...gate.querySelectorAll('[data-gate-check]')].map((row) => [
    row.dataset.gateCheck,
    { row, input: row.querySelector('input'), value: row.querySelector('output'), state: row.querySelector('em') },
  ]));
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mode = 'full';
  let lastRoute = '';
  let timer;

  const signed = (value) => `${value > 0 ? '+' : ''}${value}%`.replace('-', '−');
  const inWords = (value) => (value === 0 ? 'the same as now' : `${Math.abs(value)}% ${value > 0 ? 'higher' : 'lower'} than now`);

  // What each problem means for customers, worst first.
  const problems = {
    trial: (now) => ({ who: 'Everyone', text: `live error is ${now.trial}% higher than before, and there was no trial to catch it` }),
    speed: (now) => ({ who: 'Everyone', text: `every answer now takes ${now.speed} ms, over the 100 ms limit` }),
    group: (now) => ({ who: '1 in 10', text: `error for the smallest group is ${now.group}% higher, and the overall score hid it` }),
  };

  const reasons = {
    overall: (now) => `overall error is ${inWords(now.overall)}`,
    group: (now) => `error for the smallest group is ${inWords(now.group)}`,
    speed: (now) => `answers take ${now.speed} ms, over the 100 ms limit`,
  };

  const decide = (now) => {
    const failed = Object.keys(limits).filter((name) => now[name] > limits[name]);
    const tests = mode === 'full' ? ['overall', 'group', 'speed'] : ['overall'];
    const held = tests.filter((name) => failed.includes(name));

    if (held.length) {
      const why = held.map((name) => reasons[name](now)).join(', and ');
      return {
        result: 'held', stop: 'tests', decision: 'HELD', reach: 'Nobody yet', harm: 'Nobody', level: 'alert',
        message: `Held because ${why}. Customers stay on the current model.`,
      };
    }
    if (mode === 'full' && failed.includes('trial')) {
      return {
        result: 'back', stop: 'trial', decision: 'ROLLED BACK', reach: '5%, then nobody', harm: '5%, briefly', level: 'alert',
        message: `The tests passed, but live error was ${now.trial}% higher. The trial caught it early, and everyone is back on the current model.`,
      };
    }
    const hidden = Object.keys(problems).filter((name) => failed.includes(name)).map((name) => problems[name](now));
    if (hidden.length) {
      return {
        result: 'released', stop: 'everyone', decision: 'RELEASED', reach: 'Everyone', harm: hidden[0].who, level: 'alert',
        message: `Released, but ${hidden[0].text}.`,
      };
    }
    return {
      result: 'released', stop: 'everyone', decision: 'RELEASED', reach: 'Everyone', harm: 'Nobody', level: 'stable',
      message: mode === 'full'
        ? 'Every check passed and the trial agreed, so the new model goes to everyone.'
        : 'Released, and this time the overall score told the whole story.',
    };
  };

  const stateOf = (name, now, outcome) => {
    if (mode === 'overall' && name !== 'overall') return 'skipped';
    if (name === 'trial' && outcome.result === 'held') return 'waiting';
    return now[name] > limits[name] ? 'over' : 'pass';
  };
  const stateText = { skipped: 'NOT CHECKED', waiting: 'NOT REACHED', over: 'OVER LIMIT', pass: 'PASS' };

  // The satellite travels to where the model stopped. After a rollback it returns to the start.
  const travel = ({ stop, result }) => {
    const route = `${mode}-${stop}-${result}`;
    track.dataset.mode = mode;
    if (route === lastRoute) return;
    lastRoute = route;
    clearTimeout(timer);
    track.dataset.stop = stop;
    track.dataset.result = result;
    if (result !== 'back') return;
    timer = setTimeout(() => { track.dataset.stop = 'start'; }, calm.matches ? 0 : 1100);
  };

  const update = () => {
    const now = Object.fromEntries(Object.entries(checks).map(([name, { input }]) => [name, Number(input.value)]));
    const outcome = decide(now);
    Object.entries(checks).forEach(([name, { row, input, value, state }]) => {
      const isSpeed = name === 'speed';
      row.dataset.state = stateOf(name, now, outcome);
      value.textContent = isSpeed ? `${now.speed} ms` : signed(now[name]);
      state.textContent = stateText[row.dataset.state];
      input.setAttribute('aria-valuetext', isSpeed ? `${now.speed} milliseconds` : inWords(now[name]));
    });
    gate.dataset.level = outcome.level;
    find('decision').textContent = outcome.decision;
    find('reach').textContent = outcome.reach;
    find('harm').textContent = outcome.harm;
    find('harm').dataset.harm = outcome.harm !== 'Nobody';
    if (find('message').textContent !== outcome.message) find('message').textContent = outcome.message;
    modes.forEach((button) => button.setAttribute('aria-pressed', button.dataset.gateMode === mode));
    presets.forEach((button) => {
      const model = models[button.dataset.gateModel];
      button.setAttribute('aria-pressed', Object.keys(model).every((name) => model[name] === now[name]));
    });
    travel(outcome);
  };

  modes.forEach((button) => button.addEventListener('click', () => { mode = button.dataset.gateMode; update(); }));
  presets.forEach((button) => button.addEventListener('click', () => {
    Object.entries(models[button.dataset.gateModel]).forEach(([name, value]) => { checks[name].input.value = value; });
    update();
  }));
  Object.values(checks).forEach(({ input }) => input.addEventListener('input', update));

  update();
  gate.classList.add('is-ready');
})();
