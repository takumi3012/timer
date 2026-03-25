let time = 0;
let timer = null;

function start() {
  if (timer !== null) return;

  timer = setInterval(() => {
    time += 10;
    updateDisplay();
  }, 10);

  document.querySelector(".start").disabled = true;
  document.querySelector(".reset").disabled=true;
}

function stop() {
  clearInterval(timer);
  timer = null;

  document.querySelector(".start").disabled = false;
  document.querySelector(".reset").disabled=false;
}

function reset() {
    time = 0;
    stop();
    updateDisplay();
}

function updateDisplay() {
  let ms = Math.floor((time % 1000) / 10);
  let s = Math.floor((time / 1000) % 60);
  let m = Math.floor((time / 60000) % 60);
  let h = Math.floor(time / 3600000);

  ms = String(ms).padStart(2, "0");
  s = String(s).padStart(2, "0");
  m = String(m).padStart(2, "0");
  h = String(h).padStart(2, "0");

  document.getElementById("timer").textContent =
    `${h}:${m}:${s}:${ms}`;
}

document.querySelector(".start").addEventListener("click", start);
document.querySelector(".stop").addEventListener("click", stop);
document.querySelector(".reset").addEventListener("click", reset);