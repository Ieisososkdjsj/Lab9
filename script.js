var t1 = null;
var saved = false;
var storageKey = "lab9_seconds_on_page";
var cdTimer = null;
var cdTarget = null;
var cdName = "";
var lastBg = 0;

function plural(n, forms) {
  var a = Math.abs(n) % 100;
  var b = a % 10;
  if (a > 10 && a < 20) {
    return forms[2];
  }
  if (b > 1 && b < 5) {
    return forms[1];
  }
  if (b === 1) {
    return forms[0];
  }
  return forms[2];
}

function showOnPage() {
  var now = new Date();
  var sec = Math.floor((now.getTime() - t1.getTime()) / 1000);
  document.getElementById("nowTime").innerHTML = sec + " с";
}

function showPrevious() {
  var prev = null;
  try {
    prev = localStorage.getItem(storageKey);
  } catch (e) {
    prev = null;
  }
  if (prev !== null) {
    document.getElementById("prevTime").innerHTML = prev + " с";
  } else {
    document.getElementById("prevTime").innerHTML = "это первое посещение";
  }
}

function chooseBackground() {
  var s = new Date().getSeconds();
  var n = Math.floor(s / 15) + 1;
  document.getElementById("secNow").innerHTML = s;
  if (n !== lastBg) {
    document.body.style.backgroundImage = "url(bg" + n + ".jpg)";
    document.getElementById("bgName").innerHTML = "bg" + n + ".jpg";
    lastBg = n;
  }
}

function person_in() {
  t1 = new Date();
  showPrevious();
  showOnPage();
  chooseBackground();
  setInterval(showOnPage, 1000);
  setInterval(chooseBackground, 1000);
}

function person_out() {
  if (saved || t1 === null) {
    return;
  }
  saved = true;
  var t2 = new Date();
  var t3 = t2.getTime() - t1.getTime();
  t3 = Math.round(t3 / 1000);
  try {
    localStorage.setItem(storageKey, t3);
  } catch (e) {}
  alert("Вы были на сайте " + t3 + " с");
}

window.addEventListener("pagehide", person_out);

function updateCountdown() {
  var out = document.forms["countdown"].elements["left"];
  var diff = cdTarget.getTime() - new Date().getTime();
  if (diff <= 0) {
    clearInterval(cdTimer);
    out.value = "Событие «" + cdName + "» наступило!";
    return;
  }
  diff = Math.ceil(diff / 1000) * 1000;
  var days = Math.floor(diff / 86400000);
  var hours = Math.floor((diff % 86400000) / 3600000);
  var minutes = Math.floor((diff % 3600000) / 60000);
  var seconds = Math.floor((diff % 60000) / 1000);
  out.value =
    days +
    " " +
    plural(days, ["день", "дня", "дней"]) +
    " " +
    hours +
    " " +
    plural(hours, ["час", "часа", "часов"]) +
    " " +
    minutes +
    " " +
    plural(minutes, ["минута", "минуты", "минут"]) +
    " " +
    seconds +
    " " +
    plural(seconds, ["секунда", "секунды", "секунд"]);
}

function stopCountdown() {
  clearInterval(cdTimer);
  cdTarget = null;
  var f = document.forms["countdown"];
  f.elements["left"].value = "";
  f.elements["edate"].classList.remove("error");
  f.elements["etime"].classList.remove("error");
}

function startCountdown() {
  var f = document.forms["countdown"];
  var dateEl = f.elements["edate"];
  var timeEl = f.elements["etime"];
  dateEl.classList.remove("error");
  timeEl.classList.remove("error");

  if (dateEl.value === "") {
    dateEl.classList.add("error");
    dateEl.focus();
    alert("Укажите дату события.");
    return;
  }
  if (timeEl.value === "") {
    timeEl.classList.add("error");
    timeEl.focus();
    alert("Укажите время события.");
    return;
  }

  var dp = dateEl.value.split("-");
  var tp = timeEl.value.split(":");
  var target = new Date(+dp[0], +dp[1] - 1, +dp[2], +tp[0], +tp[1], 0);

  if (isNaN(target.getTime())) {
    dateEl.classList.add("error");
    alert("Дата или время указаны неверно.");
    return;
  }
  if (target.getTime() <= new Date().getTime()) {
    dateEl.classList.add("error");
    timeEl.classList.add("error");
    dateEl.focus();
    alert("Указанные дата и время уже прошли. Укажите время будущего события.");
    return;
  }

  cdTarget = target;
  cdName = f.elements["ename"].value.trim();
  if (cdName === "") {
    cdName = "Событие";
  }
  clearInterval(cdTimer);
  updateCountdown();
  cdTimer = setInterval(updateCountdown, 1000);
}

function newYearCountdown() {
  var f = document.forms["countdown"];
  var year = new Date().getFullYear() + 1;
  f.elements["ename"].value = "Новый год";
  f.elements["edate"].value = year + "-01-01";
  f.elements["etime"].value = "00:00";
  startCountdown();
}
