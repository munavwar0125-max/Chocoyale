const track = document.querySelector(".track");
const slider = document.querySelector(".slider");
const slides = track.children;
const all = slides.length;
let idx = 0;

function changeBackground() {
  slider.style.backgroundImage = `url("${slides[idx].src}")`;
}

// Initial background
changeBackground();

setInterval(() => {
  idx = (idx + 1) % all;
  track.style.transform = `translateX(-${idx * (100 / all)}%)`;
  changeBackground();
}, 5000);

const s = document.querySelector(".slyr");
const t = document.querySelector(".trac");

const nxtBtn = document.getElementById("nxtBtn");
const prevBtn = document.getElementById("preBtn");

let i = 0;
let total = 9;

nxtBtn.addEventListener("click", function () {
  go(1);
});

prevBtn.addEventListener("click", function () {
  go(-1);
});

function go(step) {
  let newIdx = i + step;
  if (newIdx < 0) {
    newIdx = 0;
  }
  if (newIdx > total - 1) {
    newIdx = total - 1;
  }

  i = newIdx;
  render();
}

function render() {
  t.style.transform = `translateX(-${i * (100 / total)}%)`;
}

const c = document.querySelector(".ctr");
const p = document.querySelector(".pack");

const nBtn = document.getElementById("nBtn");
const pBtn = document.getElementById("pBtn");

let k = 0;
let tot = 6;
let visible = 2;

nBtn.addEventListener("click", function () {
  gos(1);
});

pBtn.addEventListener("click", function () {
  gos(-1);
});

function gos(step) {
  k += step;
  if (k < 0) {
    k = 0;
  }
  if (k > tot - visible) {
    k = tot - visible;
  }

  renders();
}

function renders() {
  p.style.transform = `translateX(-${k * (100 / tot)}%)`;
}
