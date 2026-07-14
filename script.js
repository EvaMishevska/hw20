const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = 500;
canvas.height = 500;

function clock () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(250, 250, 200, 0, 2 * Math.PI);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'black'
    ctx.stroke();

    ctx.font = "20px Arial";
    ctx.textAlign = 'center';

    for (let i = 0; i < 60; i++) {
        let hour = i % 5 === 0;

        let lineHour = hour ? 20 : 10;

        let angle = (i * Math.PI) / 30;

        let x1 = 250 + Math.cos(angle) * 200;
        let y1 = 250 + Math.sin(angle) * 200;

        let x2 = 250 + Math.cos(angle) * (200 - lineHour);
        let y2 = 250 + Math.sin(angle) * (200 - lineHour);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2,y2);
        ctx.lineWidth = hour ? 4 : 1.5;
        ctx.strokeStyle = 'black'
        ctx.stroke();


        if(hour) {
            let hourNum = i / 5 + 3;
            if (hourNum > 12) hourNum -= 12;

            let xText = 250 + Math.cos(angle) * (200 - 45);
            let yText = 250 + Math.sin(angle) * (200 - 45);

            ctx.fillStyle = 'black';
            ctx.fillText(hourNum.toString(), xText, yText)

        }
    }

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const secAngle = (seconds * Math.PI / 30) - Math.PI / 2; 
    const minAngle = (minutes * Math.PI / 30) + (seconds * Math.PI / 1800) - Math.PI / 2; 
    const hourAngle = ((hours % 12) * Math.PI / 6) + (minutes * Math.PI / 360) - Math.PI / 2;

    ctx.lineCap = 'round';

    function drawHand(angle, length, width, color) { 
        ctx.beginPath(); 
        ctx.moveTo(250, 250); 
        ctx.lineTo(250 + Math.cos(angle) * length, 250 + Math.sin(angle) * length); 
        ctx.lineWidth = width; 
        ctx.strokeStyle = color; 
        ctx.stroke(); 
    }

    drawHand(hourAngle, 100, 8, 'black');

    drawHand(minAngle, 150, 5, 'blue');

    drawHand(secAngle, 170, 2, 'red');

    ctx.beginPath();
    ctx.arc(250, 250, 3, 0, 2 * Math.PI);
    ctx.lineWidth = 4;
    ctx.stroke();
}

setInterval(clock, 1000);

clock();