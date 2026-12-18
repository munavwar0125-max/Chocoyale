const track = document.querySelector(".track");
const slides = track.children;
const all = slides.length;
let idx = 0;
setInterval(() => {
  idx = (idx + 1) % all;
  track.style.transform = `translateX(-${idx * (100 / all)}%)`;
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

nBtn.addEventListener("click", function () {
  gos(1);
});

pBtn.addEventListener("click", function () {
  gos(-1);
});

function gos(step) {
  let newId = k + step;
  if (newId < 0) {
    newId = 0;
  }
  if (newId > tot - 1) {
    newId = tot - 1;
  }

  k = newId;
  renders();
}

function renders() {
  p.style.transform = `translateX(-${k * (100 / tot)}%)`;
}
