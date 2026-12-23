// Interactive demo for the "Drift or skew?" article. All data is simulated.
(() => {
  'use strict';

  const lab = document.querySelector('[data-lab]');
  if (!lab) return;

  const find = (name) => lab.querySelector(`[data-lab-${name}]`);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slider = find('shift');
  const paths = Object.fromEntries([...lab.querySelectorAll('[data-lab-path]')].map((path) => [path.dataset.labPath, path]));

  // --- The simulation -------------------------------------------------------------

  const TRAINING = { mean: 8, spread: 2 };
  const MAX_X = 20;
  const DRIFT_RANGE = 5; // Thousand miles the average moves at full drift.
  const KM_PER_MILE = 1.609; // Full skew: kilometres recorded as miles.

  const density = (x, { mean, spread }) => Math.exp(-0.5 * ((x - mean) / spread) ** 2) / (spread * Math.sqrt(2 * Math.PI));
  const actualCost = (mileage) => 300 + 5 * (mileage - 5) ** 2;

  // The least-squares straight line through the curved costs, for customers spread like `data`.
  const fitLine = ({ mean, spread }) => {
    const slope = 10 * (mean - 5);
    const average = 300 + 5 * ((mean - 5) ** 2 + spread ** 2);
    return (x) => average + slope * (x - mean);
  };

  const average = (data, value) => {
    let total = 0;
    let weight = 0;
    for (let z = -4; z <= 4; z += 0.05) {
      const w = Math.exp(-0.5 * z * z);
      total += w * value(data.mean + z * data.spread);
      weight += w;
    }
    return total / weight;
  };

  const cumulative = (z) => {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const tail = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
      * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - tail : tail;
  };

  // Population stability index over ten equal-sized bins of the training data.
  const DECILES = [-1.2816, -0.8416, -0.5244, -0.2533, 0, 0.2533, 0.5244, 0.8416, 1.2816];
  const driftScore = (training, live) => {
    const edges = DECILES.map((z) => cumulative((training.mean + z * training.spread - live.mean) / live.spread));
    return [...edges, 1].reduce((score, edge, index) => {
      const share = Math.max(edge - (edges[index - 1] ?? 0), 0.0001);
      return score + (share - 0.1) * Math.log(share / 0.1);
    }, 0);
  };

  // --- State ----------------------------------------------------------------------

  let mode = 'drift';
  let shift = 0; // 0 to 1
  let training = { ...TRAINING };
  let level = '';
  let animation = 0;

  const factor = () => (mode === 'skew' ? 1 + shift * (KM_PER_MILE - 1) : 1);
  const received = () => (mode === 'drift'
    ? { mean: TRAINING.mean + shift * DRIFT_RANGE, spread: TRAINING.spread }
    : { mean: TRAINING.mean * factor(), spread: TRAINING.spread * factor() });

  const LEVEL_MESSAGES = {
    stable: 'Drag the live data to the right, or use the slider.',
    watch: 'Worth watching. The live data is moving away from the training data.',
    alert: 'Alert. The live data no longer matches the training data. Which fix would you choose?',
  };
  const say = (message) => { find('message').textContent = message; };

  // --- Drawing --------------------------------------------------------------------

  const toX = (x) => (x / MAX_X) * 600;
  const trace = (toY, from = 0, to = MAX_X) => {
    const points = [];
    for (let step = 0; step <= 100; step += 1) {
      const x = from + ((to - from) * step) / 100;
      points.push(`${toX(x).toFixed(1)} ${toY(x).toFixed(1)}`);
    }
    return points;
  };
  const line = (points) => `M${points.join('L')}`;
  const setPath = (name, value) => paths[name].setAttribute('d', value);

  const draw = () => {
    const live = received();
    const model = fitLine(training);
    const scale = factor();
    // Skewed values no longer mean what they did, so the same reading now belongs to a lower true mileage.
    const actual = (x) => actualCost(x / scale);

    const height = (data) => (x) => 146 - density(x, data) * 660;
    [['training', training], ['live', live]].forEach(([name, data]) => {
      const points = trace(height(data));
      setPath(`${name}Line`, line(points));
      setPath(`${name}Area`, `${line(points)}L600 150L0 150Z`);
    });

    const costToY = (cost) => 146 - ((cost - 100) / 1350) * 140;
    const from = Math.max(live.mean - 2 * live.spread, 0);
    const to = Math.min(live.mean + 2 * live.spread, MAX_X);
    setPath('actualLine', line(trace((x) => costToY(actual(x)))));
    setPath('modelLine', line(trace((x) => costToY(model(x)))));
    setPath('errorArea', `${line([
      ...trace((x) => costToY(actual(x)), from, to),
      ...trace((x) => costToY(model(x)), from, to).reverse(),
    ])}Z`);

    const customers = mode === 'drift' ? live : TRAINING;
    const error = average(customers, (x) => Math.abs(model(x * scale) - actualCost(x))) / average(customers, actualCost);
    const score = driftScore(training, live);
    const nextLevel = score >= 0.25 ? 'alert' : score >= 0.1 ? 'watch' : 'stable';

    find('score').textContent = Math.abs(score).toFixed(2);
    find('status').textContent = nextLevel.toUpperCase();
    find('error').textContent = `${Math.round(error * 100)}%`;
    find('release').textContent = nextLevel === 'alert' ? 'HELD' : 'GATED';
    slider.setAttribute('aria-valuetext', `${Math.round(shift * 100)}%, drift score ${score.toFixed(2)}, ${nextLevel}`);

    if (nextLevel === level) return;
    level = nextLevel;
    lab.dataset.level = level;
    if (!animation) say(LEVEL_MESSAGES[level]);
  };

  const setShift = (value) => {
    cancelAnimationFrame(animation);
    animation = 0;
    shift = Math.min(Math.max(value, 0), 1);
    slider.value = Math.round(shift * 100);
    draw();
  };

  // Moves smoothly to a new state, or jumps there with reduced motion.
  const settle = (apply) => {
    cancelAnimationFrame(animation);
    const start = performance.now();
    const step = (now) => {
      const progress = reducedMotion.matches ? 1 : Math.min(Math.max((now - start) / 700, 0), 1);
      apply(1 - (1 - progress) ** 3);
      slider.value = Math.round(shift * 100);
      draw();
      animation = progress < 1 ? requestAnimationFrame(step) : 0;
    };
    animation = requestAnimationFrame(step);
  };

  // --- Controls -------------------------------------------------------------------

  const reset = (nextMode = mode) => {
    mode = nextMode;
    training = { ...TRAINING };
    lab.querySelectorAll('[data-lab-mode]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.labMode === mode));
    });
    find('label').textContent = mode === 'drift' ? 'How far customers have moved' : 'How wrong the live values are';
    level = '';
    setShift(0);
  };

  const fixes = {
    retrain: () => {
      if (mode === 'skew') {
        say('No change. The training data was never wrong, so retraining gives you the same model.');
        return;
      }
      const from = { ...training };
      const to = received();
      say('Fixed. The model has now learned from today’s customers.');
      settle((progress) => {
        training = {
          mean: from.mean + (to.mean - from.mean) * progress,
          spread: from.spread + (to.spread - from.spread) * progress,
        };
      });
    },
    pipeline: () => {
      if (mode === 'drift') {
        say('No change. The pipeline was working. It’s the customers who are different.');
        return;
      }
      const from = shift;
      say('Fixed. Live values match the training data again, and the model never had to change.');
      settle((progress) => { shift = from * (1 - progress); });
    },
  };

  slider.addEventListener('input', () => setShift(slider.value / 100));
  find('reset').addEventListener('click', () => reset());
  lab.querySelectorAll('[data-lab-mode]').forEach((button) => {
    button.addEventListener('click', () => reset(button.dataset.labMode));
  });
  lab.querySelectorAll('[data-lab-fix]').forEach((button) => {
    button.addEventListener('click', () => {
      if (level === 'stable') say('Nothing to fix yet. Move the live data first.');
      else fixes[button.dataset.labFix]();
    });
  });

  // The live curve can also be dragged directly on the charts.
  const charts = find('drag');
  let grab = null;
  charts.addEventListener('pointerdown', (event) => {
    if (event.button) return;
    grab = { x: event.clientX, shift };
    charts.setPointerCapture(event.pointerId);
  });
  charts.addEventListener('pointermove', (event) => {
    if (!grab) return;
    const moved = ((event.clientX - grab.x) / charts.clientWidth) * MAX_X;
    setShift(grab.shift + moved / DRIFT_RANGE);
  });
  ['pointerup', 'pointercancel'].forEach((name) => charts.addEventListener(name, () => { grab = null; }));

  reset();
  lab.classList.add('is-ready');
})();
