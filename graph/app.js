const canvas = document.getElementById("circleCanvas");
const ctx = canvas.getContext('2d');

const h = 200;
const k = 200;
const radiusInput = document.getElementById("radiusInput");
const rb = document.getElementById("radiusButton");
let x = 0;
let interval;

function drawCircle(h, k, r) {
    // ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    for (let angle = 0; angle <= 2 * Math.PI; angle += 0.01) {
        const x = h + r * Math.cos(angle);
        const y = k + r * Math.sin(angle);

        ctx.lineTo(x, y);  // Draw line to each point on the circle
    }

    ctx.closePath();
    ctx.stroke();
}


rb.addEventListener('click', function () {
    const radius = parseFloat(radiusInput.value);

    if (isNaN(radius) || radius <= 0) {
        alert("Please enter a valid radius.");
    } else {
        clearInterval(interval);
        interval = setInterval(function () {
            x += 5; 
            drawCircle(h, k, radius + x);
        }, 1000);
    }
});

