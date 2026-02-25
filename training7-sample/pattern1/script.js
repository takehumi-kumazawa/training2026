const clock = document.getElementById("clock");

const formatDate = (date) => {
  return ("0" + date).slice(-2);
};

function updateTime() {
  const now = new Date();

  // 年・月・日
  const year = now.getFullYear();
  let month = now.getMonth() + 1; 
  let day = now.getDate();
  // 時・分・秒
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // 2桁表示
  month = formatDate(month);
  day = formatDate(day);
  hours = formatDate(hours);
  minutes = formatDate(minutes);
  seconds = formatDate(seconds);

  // 日付と時間を配列にする
  // const dateArray = [year, month, day];
  // const timeArray = [hours, minutes, seconds];
  // const dateString = dateArray.join("-");
  // const timeString = timeArray.join(":");
  // const result = dateString + " " + timeString;
  const result = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  clock.innerHTML = result;
}
setInterval(updateTime, 1000);

updateTime();
