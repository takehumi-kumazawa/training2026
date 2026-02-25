const clock = document.getElementById("clock");

function updateTime() {
  const now = new Date();
  const formatedDate = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(now).replaceAll("/", "-");

  clock.innerHTML = formatedDate;
}
setInterval(updateTime, 1000);

updateTime();
