# Отчет по лабораторной работе № 9

**Тема:** Работа с датой и временем

**Название:** Объект Date: время пребывания на странице, смена фона по текущей секунде и обратный отсчёт до будущего события

## Цель работы

Научиться работать с объектом `Date` в JavaScript: получать текущие дату и время, вычислять разницу между двумя моментами времени в миллисекундах, переводить её в дни, часы, минуты и секунды, а также использовать обработчики событий `onLoad` и `onUnload` и таймеры.

## Задание

1. Скрипт вычисляет количество секунд, которые пользователь был на странице. Описать две функции: первая срабатывает на событие `onLoad` и запоминает время, вторая срабатывает на событие `onUnload` и сравнивает время.
2. Загрузить фон страницы в зависимости от текущей секунды.
3. В виде формы ввести дату и время будущего события (например, Новый год). Скрипт отсчитывает в отдельном текстовом поле, сколько дней, часов, минут и секунд осталось до указанной даты.

## Реализация

| Блок на странице | Что происходит | Использованные средства |
|---|---|---|
| Время на странице | `person_in()` запоминает время загрузки (`onLoad`), `person_out()` при закрытии или обновлении страницы (`onUnload`) вычисляет разницу и сохраняет число секунд. После обновления страницы оно показывается в строке «Прошлый раз вы пробыли на странице». Текущее время пребывания обновляется каждую секунду | `new Date()`, `getTime()`, `Math.round()`, `setInterval()`, `localStorage` |
| Фон по секундам | Секунды 0–14: `bg1.jpg`, 15–29: `bg2.jpg`, 30–44: `bg3.jpg`, 45–59: `bg4.jpg`. Фон устанавливается при загрузке и меняется, когда секунда переходит в другой диапазон | `getSeconds()`, `Math.floor()`, `style.backgroundImage` |
| Обратный отсчёт | В форме указываются название, дата и время события (или нажимается кнопка «Новый год»). В текстовое поле «Осталось» каждую секунду выводится остаток времени | `getTime()`, `Math.floor()`, `%`, `setInterval()` |

## Расчёт оставшегося времени

Разница между датой события и текущим моментом вычисляется в миллисекундах:

`diff = событие.getTime() - сейчас.getTime()`

Затем она делится на дни, часы, минуты и секунды (в одних сутках 86 400 000 мс, в часе 3 600 000 мс, в минуте 60 000 мс, в секунде 1000 мс):

| Величина | Формула |
|---|---|
| Дни | `Math.floor(diff / 86400000)` |
| Часы | `Math.floor((diff % 86400000) / 3600000)` |
| Минуты | `Math.floor((diff % 3600000) / 60000)` |
| Секунды | `Math.floor((diff % 60000) / 1000)` |

Оператор `%` даёт остаток от деления, поэтому после выделения целых дней остаются миллисекунды, из которых выделяются часы, и так далее. Перед делением остаток округляется вверх до целых секунд, чтобы отсчёт начинался с ровного значения. Окончания слов («день, дня, дней» и т. д.) подбираются функцией `plural()`.

## Проверка данных

- Если дата не указана, выводится `alert`, поле подсвечивается красным.
- Если время не указано, выводится `alert`.
- Если указанные дата и время уже прошли, выводится `alert` с просьбой указать будущее событие, отсчёт не запускается.
- Когда время события наступает, отсчёт останавливается и в поле выводится сообщение о наступлении события.

## Особенности браузеров

Современные браузеры не показывают окна `alert` во время закрытия страницы (событие `onUnload`), поэтому результат первого блока дополнительно сохраняется в `localStorage` и выводится на странице при следующей загрузке. Для надёжности используется также событие `pagehide`, повторное сохранение при этом исключено.

## Структура проекта

| Файл | Назначение |
|---|---|
| `index.html` | Страница с тремя блоками |
| `style.css` | Оформление страницы |
| `script.js` | Функции времени на странице, смены фона и обратного отсчёта |
| `bg1.jpg`, `bg2.jpg`, `bg3.jpg`, `bg4.jpg` | Фоновые рисунки |

## Исходный код

### index.html

```html
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Лабораторная работа № 9. Работа с датой и временем</title>
<link rel="stylesheet" type="text/css" href="style.css">
</head>
<body onload="person_in()" onunload="person_out()">
<div class="page">
<h1>Работа с датой и временем</h1>
<p class="note">Объект Date: время на странице, фон по секундам и обратный отсчёт.</p>

<section class="task">
<h2>Время на странице</h2>
<p class="caption">При загрузке страницы время запоминается, при её закрытии или обновлении вычисляется, сколько секунд вы провели на странице.</p>
<p class="line">Вы на странице: <strong id="nowTime">0 с</strong></p>
<p class="line">Прошлый раз вы пробыли на странице: <strong id="prevTime">—</strong></p>
</section>

<section class="task">
<h2>Фон страницы по текущей секунде</h2>
<p class="caption">Секунды 0–14: bg1.jpg, 15–29: bg2.jpg, 30–44: bg3.jpg, 45–59: bg4.jpg.</p>
<p class="line">Текущая секунда: <strong id="secNow">—</strong></p>
<p class="line">Загруженный фон: <strong id="bgName">—</strong></p>
</section>

<section class="task">
<h2>Обратный отсчёт до события</h2>
<p class="caption">Укажите название, дату и время будущего события или нажмите «Новый год».</p>
<form name="countdown" id="countdown" novalidate autocomplete="off" onsubmit="return false" onreset="stopCountdown()">

<div class="row">
<label for="ename">Событие</label>
<input type="text" id="ename" name="ename" maxlength="40" placeholder="Например, день рождения">
</div>

<div class="row">
<label for="edate">Дата</label>
<input type="date" id="edate" name="edate">
</div>

<div class="row">
<label for="etime">Время</label>
<input type="time" id="etime" name="etime" value="00:00">
</div>

<div class="buttons">
<button type="button" class="main" onclick="startCountdown()">Запустить отсчёт</button>
<button type="button" onclick="newYearCountdown()">Новый год</button>
<button type="reset">Сбросить</button>
</div>

<div class="row result-row">
<label for="left">Осталось</label>
<input type="text" id="left" name="left" readonly>
</div>

</form>
</section>

</div>
<script src="script.js"></script>
</body>
</html>
```

### style.css

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: "Segoe UI", Arial, sans-serif;
  background-color: #e9edf2;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  color: #1f2933;
  line-height: 1.5;
}

.page {
  max-width: 740px;
  margin: 28px auto;
  padding: 28px 34px 34px;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 6px;
  border-top: 6px solid #264653;
  box-shadow: 0 2px 12px rgba(31, 41, 51, 0.18);
}

h1 { margin: 0 0 6px; font-size: 26px; color: #264653; }
h2 { margin: 0 0 6px; font-size: 20px; color: #264653; }

.note { margin: 0 0 22px; color: #5b6770; }

.task {
  margin-bottom: 22px;
  padding: 18px 20px 14px;
  border: 1px solid #c9d1d9;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.7);
}

.caption { margin: 0 0 12px; color: #5b6770; }

.line { margin: 4px 0; }

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  margin-bottom: 12px;
}

.row > label { width: 90px; font-weight: 600; }

.row input {
  flex: 1;
  min-width: 200px;
  padding: 9px 12px;
  border: 1px solid #aeb8c2;
  border-radius: 4px;
  font: inherit;
  background: #fff;
}

input:focus { outline: 2px solid #e9a23b; outline-offset: 1px; }

.error { border-color: #c0392b !important; background: #fdf1ef !important; }

.result-row input { background: #f6efe0; font-weight: 600; font-size: 17px; }

.buttons { display: flex; flex-wrap: wrap; gap: 10px; margin: 6px 0 16px; }

button {
  padding: 10px 20px;
  border: 0;
  border-radius: 4px;
  background: #dde3e9;
  color: #1f2933;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

button:hover { background: #cdd5dc; }

button.main { background: #264653; color: #fff; }
button.main:hover { background: #1b3440; }

@media (max-width: 560px) {
  .page { margin: 12px; padding: 20px 16px 20px; }
  .task { padding: 14px 12px 10px; }
  .row > label { width: 100%; }
}
```

### script.js

```javascript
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
  } catch (e) {
  }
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
    days + " " + plural(days, ["день", "дня", "дней"]) + " " +
    hours + " " + plural(hours, ["час", "часа", "часов"]) + " " +
    minutes + " " + plural(minutes, ["минута", "минуты", "минут"]) + " " +
    seconds + " " + plural(seconds, ["секунда", "секунды", "секунд"]);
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
```

## Вывод

В ходе работы изучен объект `Date`: с его помощью запоминается время загрузки страницы и вычисляется время пребывания на ней, выбирается фон страницы по текущей секунде и организован обратный отсчёт до будущего события с делением разницы в миллисекундах на дни, часы, минуты и секунды. Для периодического обновления данных использован таймер `setInterval()`, для обработки загрузки и закрытия страницы обработчики `onLoad` и `onUnload`.
