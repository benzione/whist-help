"use strict";

// Matches the app's classic and progressive scoring rules for one player.
function points(declared, taken, over, voidRound, progressive) {
  if (voidRound) return 0;
  if (declared === 0) {
    if (taken === 0) return over ? 25 : 50;
    return -50 + 10 * (taken - 1);
  }
  if (declared === taken) return declared * declared + 10;
  let penalty = 10;
  if (progressive) {
    if (declared < 5) penalty = 5;
    if (declared === 6) penalty = 15;
    if (declared >= 7) penalty = 20;
  }
  return -penalty * Math.abs(declared - taken);
}

const byID = id => document.getElementById(id);
const calculator = byID("calculator");

function updateScore() {
  const declared = Number(byID("declared").value);
  const taken = Number(byID("taken").value);
  const exact = declared === taken;
  byID("zero").hidden = !(exact && declared === 0);
  byID("missed").hidden = exact;
  if (exact) byID("void").checked = false;

  for (const key of ["classic", "progressive"]) {
    const score = points(declared, taken, byID("over").checked, byID("void").checked, key === "progressive");
    const result = byID(key);
    result.classList.toggle("loss", score < 0);
    result.textContent = score > 0 ? "+" + score : score < 0 ? "−" + Math.abs(score) : "0";
  }
}

calculator.addEventListener("change", updateScore);
window.addEventListener("pageshow", updateScore);
updateScore();
calculator.hidden = false;
