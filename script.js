const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const meridiemEl = document.getElementById("meridiem");
const dateEl = document.getElementById("date");
const timezoneEl = document.getElementById("timezone");
const themeToggle = document.getElementById("themeToggle");
const formatToggle = document.getElementById("formatToggle");

const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

let is24Hour = true;

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let meridiem = "";

  if (!is24Hour) {
    meridiem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
  }

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(now.getMinutes());
  secondsEl.textContent = pad(now.getSeconds());
  meridiemEl.textContent = meridiem;

  dateEl.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${WEEKDAYS[now.getDay()]}`;
}

function initTimezone() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offsetMin = -new Date().getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const offsetH = pad(Math.floor(Math.abs(offsetMin) / 60));
  const offsetM = pad(Math.abs(offsetMin) % 60);
  timezoneEl.textContent = `${tz} (UTC${sign}${offsetH}:${offsetM})`;
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "light" ? "☀️" : "🌙";
  localStorage.setItem("clock-theme", theme);
}

function initTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const saved = localStorage.getItem("clock-theme");
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "light" ? "dark" : "light");
});

formatToggle.addEventListener("click", () => {
  is24Hour = !is24Hour;
  formatToggle.textContent = is24Hour ? "24H" : "12H";
  updateClock();
});

initTheme();
initTimezone();
updateClock();
setInterval(updateClock, 1000);
