//clock code ------------------- 
// const clock = document.getElementById("clock");

// function updateClock() {

//     const currentTime = new Date().toLocaleTimeString("en-IN", {
//         timeZone: "Asia/Kolkata",
//         hour: "2-digit",
//         minute: "2-digit",
//         second: "2-digit",
//         hour12: true
//     });

//     clock.textContent = currentTime;
// }
// updateClock();
// setInterval(updateClock, 1000);

const clock = document.getElementById("clock");
const country = document.getElementById("country");
const button = document.getElementById("changeBtn");

let timezone = "Asia/Kolkata";

function updateClock() {

    const currentTime = new Date().toLocaleTimeString("en-IN", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    clock.textContent = currentTime;
}

button.addEventListener("click", function () {

    if (timezone === "Asia/Kolkata") {
        timezone = "America/New_York";
        country.textContent = "America";
    }

    else if (timezone === "America/New_York") {
        timezone = "Europe/London";
        country.textContent = " London";
    }

    else {
        timezone = "Asia/Kolkata";
        country.textContent = "India";
    }

    updateClock();
});

updateClock();
setInterval(updateClock, 1000);


//Stopwtach code----------------------------



let milli = 0;
let sec = 0;
let min = 0;
let hrs = 0;

let timer = false;

function start() {
    timer = true;
    startUpdate();
}

function stop() {
    timer = false;
}

function reset() {
    milli = 0;
    sec = 0;
    min = 0;
    hrs = 0;
    
    document.getElementById("stopwatch").innerHTML = "00:00:00:00";
}

function startUpdate() {
    if (timer == true) {
        milli = milli + 1;

        if(milli == 100) {
            sec = sec +1;
            milli = 0;
        }

        if (sec == 60) {
            min = min +1;
            sec = 0;
        }

        if (min == 60 ){
            hrs = hrs +1;
            min = 0;
        }

        let getSec = sec;
        let getMin = min;
        let getHrs = hrs;

        if (sec <10 ) {
            getSec = "0" + sec;
        }
        if (min <10 ) {
            getMin = "0" +min;

        }
        if (hrs <10 ){
            getHrs = "0" + hrs;
        }

        setTimeout(startUpdate, 10);
        document.getElementById("stopwatch").innerHTML = `${getHrs}:${getMin}:${getSec}:${milli}`;
    }
}

//countdown timer code -------------------

const countDownTimer = document.getElementById("timer");
 

let timerInterval;
let totalSeconds = 0;

function startTimer() {
    totalSeconds = Number(prompt("Enter time in seconds:"));
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}


function updateTimer() {

    let minutes = Math.floor(totalSeconds /60);
    let seconds = totalSeconds % 60;
    
    let displayMins = minutes;
    let displaySec = seconds;

    if (minutes < 10 ) {
        displayMins = "0" + minutes;        
    }

    if(seconds < 10) {
        displaySec = "0" + seconds;
    }

    document.getElementById("timer").textContent = `${displayMins}:${displaySec}`;
    totalSeconds--;


    if (totalSeconds < 0 ) {
        clearInterval(timerInterval);

        document.getElementById("timer").textContent = "Time's up!";

        alert("Timer has ended!"); 
    }
   
}

function stopTimer() {
        clearInterval(timerInterval);
    }

 function resetTimer() {
        clearInterval(timerInterval);
        totalSeconds = 0;
        document.getElementById("timer").textContent = "00:00";
    }



