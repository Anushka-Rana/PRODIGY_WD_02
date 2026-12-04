
var time = 0;
var interval;
var running = false;

function displayTime() {
    var hours = Math.floor(time / 360000);
    var minutes = Math.floor((time % 360000) / 6000);
    var seconds = Math.floor((time % 6000) / 100);
    var milliseconds = time % 100;

    document.getElementById("timer").textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(milliseconds).padStart(2, "0");
}

function start() {
    if (running) return;

    running = true;

    interval = setInterval(function() {
        time++;
        displayTime();
    }, 10);
}

function pause() {
    clearInterval(interval);
    running = false;
}

function reset() {
    clearInterval(interval);
    running = false;
    time = 0;

    displayTime();

    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (!running) return;

    var lapTime = document.createElement("li");

    lapTime.textContent = document.getElementById("timer").textContent;

    document.getElementById("laps").appendChild(lapTime);
}

displayTime();
