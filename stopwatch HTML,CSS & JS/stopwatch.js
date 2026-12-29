
let hours = 0;
let minutes = 0;
let seconds = 0;
let intervalId = null;

document.getElementById("green").addEventListener("click", start);
document.getElementById("orange").addEventListener("click", stop);
document.getElementById("pink").addEventListener("click", reset);

function start() {
    if (intervalId !== null) {
        return;
    }
   intervalId = setInterval(() => {
        seconds++;

        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }

        if (minutes === 60) {
            hours++;
            minutes = 0;
        }
        document.getElementById("time").innerText =
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
        }, 1000);
}

function stop() {
    clearInterval(intervalId);
    intervalId = null;
}

function reset() {
    clearInterval(intervalId);
    intervalId = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    document.getElementById("time").innerText = "00:00:00";
}
