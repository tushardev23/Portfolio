// Display local time for visitors in other time zones.
const clock = document.getElementById('clock');
const ranchiTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit'
});
function showLocalTime() {
  clock.textContent = ' · ' + ranchiTime.format(new Date()) + ' IST';
}
showLocalTime();
setInterval(showLocalTime, 30000);
