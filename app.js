const ui = document.getElementById('ui');
const out = document.getElementById('out');

const states = {
  IDLE: ['WARMUP'],
  WARMUP: ['RUNNING', 'ERROR'],
  RUNNING: ['PAUSED', 'COMPLETE', 'ERROR'],
  PAUSED: ['RUNNING', 'ABORTED'],
  COMPLETE: ['IDLE'],
  ERROR: ['IDLE'],
  ABORTED: ['IDLE']
};

let state = 'IDLE';

ui.innerHTML = '<button id="advance">Advance</button><button id="injectError">Inject Error</button><button id="reset">Reset</button>';

function autoAdvance() {
  if (state === 'IDLE') state = 'WARMUP';
  else if (state === 'WARMUP') state = 'RUNNING';
  else if (state === 'RUNNING') state = 'PAUSED';
  else if (state === 'PAUSED') state = 'RUNNING';
  else if (state === 'COMPLETE') state = 'IDLE';
  else if (state === 'ERROR') state = 'IDLE';
  else if (state === 'ABORTED') state = 'IDLE';
}

function render() {
  out.textContent = `Current state: ${state}\nAllowed transitions: ${states[state].join(', ')}`;
}

ui.addEventListener('click', (e) => {
  if (e.target.id === 'advance') autoAdvance();
  if (e.target.id === 'injectError') {
    if (states[state].includes('ERROR')) state = 'ERROR';
  }
  if (e.target.id === 'reset') state = 'IDLE';
  render();
});

render();
