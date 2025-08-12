// src/utils/formatTime.js
const pad = (num, size = 2) => String(num).padStart(size, '0');

export function formatTime(msTotal) {
  const hours = Math.floor(msTotal / 3600000);
  const minutes = Math.floor((msTotal % 3600000) / 60000);
  const seconds = Math.floor((msTotal % 60000) / 1000);
  const milliseconds = msTotal % 1000;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds, 3)}`;
}
