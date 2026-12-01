/* M A S T R O W A L L */
var timerInterval;

function startTimer(duration, display) {
  clearInterval(timerInterval);

  var endTime = Date.now() + duration * 1000;

  function updateTimer() {
    var remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

    var minutes = Math.floor(remaining / 60);
    var seconds = remaining % 60;

    display.textContent =
      String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");

    if (remaining <= 0) {
      clearInterval(timerInterval);
    }
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 250);
}

function countdown() {
  var ttime = parseInt(document.getElementById("tmili").value, 10);

  var totaldur = Math.ceil(ttime / 1000);

  var display = document.querySelector("#timeleft");

  startTimer(totaldur, display);
}

// function startTimer(duration, display) {
//     var timer = duration, minutes, seconds;
//     setInterval(function () {
//         minutes = parseInt(timer / 60, 10);
//         seconds = parseInt(timer % 60, 10);
//         minutes = minutes < 10 ? "0" + minutes : minutes;
//         seconds = seconds < 10 ? "0" + seconds : seconds;
//         display.textContent = minutes + ":" + seconds;
//         if (--timer < 0) {
//             timer = duration;
//         }
//     }, 1000);
// }

// function countdown() {
//     var ttime = parseInt(document.getElementById('tmili').value);
//     var secs = ttime/1000;
//      var minss = secs/60;
//      var hours = Math.floor(minss/60);
//      var mins = Math.round(((minss/60) - hours)*60);
//    var totaldur = minss*60;
//     display = document.querySelector('#timeleft');
//     startTimer(totaldur, display);
// };

//////////// CALCULATOR
//function that display value
function dis(val) {
  document.getElementById("result").value += val;
}

//function that evaluates the digit and return result
function solve() {
  let x = document.getElementById("result").value;
  let y = eval(x);
  document.getElementById("result").value = y;
}

//function that clear the display
function clr() {
  document.getElementById("result").value = "";
}
document.addEventListener("keydown", function (e) {
  // F12
  if (e.key === "F12") {
    e.preventDefault();
    return false;
  }

  // Ctrl + U (View Source)
  if (e.ctrlKey && e.key.toLowerCase() === "u") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + I (Developer Tools)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + J (Console)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "j") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + C (Inspect Element)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    return false;
  }
});
