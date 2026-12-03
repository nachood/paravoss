const startButton = document.querySelector('#startButton');
const morningStep = document.querySelector('#morningStep');
const morningText = document.querySelector('#morningText');
const bomDiaText = document.querySelector('#bomDiaText');
const photo1Wrap = document.querySelector('#photo1Wrap');
const afternoonButton = document.querySelector('#afternoonButton');
const afternoonStep = document.querySelector('#afternoonStep');
const photo2Wrap = document.querySelector('#photo2Wrap');
const nightButton = document.querySelector('#nightButton');
const nightStep = document.querySelector('#nightStep');
const photo3Wrap = document.querySelector('#photo3Wrap');
const finalButton = document.querySelector('#finalButton');
const touchHint = document.querySelector('#touchHint');
const ending = document.querySelector('#ending');

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const reveal = (element) => element.classList.add('is-visible');

async function showMorning() {
  reveal(morningStep);
  reveal(morningText);
  await wait(4000);
  reveal(bomDiaText);
  await wait(3000);
  reveal(photo1Wrap);
  reveal(afternoonButton);
  photo1Wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function showAfternoon() {
  reveal(afternoonStep);
  await wait(4000);
  reveal(photo2Wrap);
  reveal(nightButton);
  photo2Wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function showNight() {
  reveal(nightStep);
  await wait(4000);
  reveal(photo3Wrap);
  reveal(finalButton);
  reveal(touchHint);
  photo3Wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showEnding() {
  reveal(ending);
  ending.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

startButton.addEventListener('click', () => {
  startButton.disabled = true;
  startButton.setAttribute('aria-disabled', 'true');
  showMorning();
});

afternoonButton.addEventListener('click', () => {
  afternoonButton.disabled = true;
  afternoonButton.setAttribute('aria-disabled', 'true');
  showAfternoon();
});

nightButton.addEventListener('click', () => {
  nightButton.disabled = true;
  nightButton.setAttribute('aria-disabled', 'true');
  showNight();
});

finalButton.addEventListener('click', () => {
  finalButton.disabled = true;
  finalButton.setAttribute('aria-disabled', 'true');
  showEnding();
});
