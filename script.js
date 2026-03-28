// === ANALOG CLOCK ===
function updateClock() {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();

  const hDeg = (h / 12) * 360 + (m / 60) * 30;
  const mDeg = (m / 60) * 360 + (s / 60) * 6;
  const sDeg = (s / 60) * 360;

  document.getElementById('hour').style.transform   = `rotate(${hDeg}deg)`;
  document.getElementById('minute').style.transform = `rotate(${mDeg}deg)`;
  document.getElementById('second').style.transform = `rotate(${sDeg}deg)`;

  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  document.getElementById('digital-time').textContent = `${hh}:${mm}:${ss}`;
}

updateClock();
setInterval(updateClock, 1000);

// === DARK MODE TOGGLE ===
document.getElementById('dark-toggle').addEventListener('change', function () {
  document.body.classList.toggle('dark', this.checked);
});
