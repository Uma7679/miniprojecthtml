let sec = 0o0;
let tens = 0o0;

let appenTens = document.getElementById("tens");
let appenSeconds = document.getElementById("seconds");
let startButton = document.getElementById("button-start");
let stopButton  = document.getElementById("button-stop");
let resetButton = document.getElementById("button-reset");
let interval;

startButton.addEventListener("click", function(){
    clearInterval(interval);
    interval = setInterval(startTimer, 10);
})

stopButton.addEventListener("click", function(){
    clearInterval(interval);
})

resetButton.addEventListener("click", function(){
    clearInterval(interval);
    sec = 0;
    tens = 0;
    appenSeconds.innerHTML = "0" + sec;
    appenTens.innerHTML = "0" + tens;
})

function startTimer(){
    tens++;

    if(tens <= 9){
        appenTens.innerHTML = "0" + tens;
    }
    if(tens>9){
        appenTens.innerHTML = tens;
    }
    if(tens>99){
        console.log(sec);
        sec++;
        appenSeconds.innerHTML = "0"+sec;
        tens = 0;
        appenTens.innerHTML = "0" + 0;
    }

    if(sec>9){
        appenSeconds.innerHTML = sec;
    }
}