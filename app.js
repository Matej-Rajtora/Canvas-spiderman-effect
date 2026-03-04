let canvas = document.querySelector("#canvas");
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;
let ctx = canvas.getContext("2d");

let dots = [];
let mouse = { x: null, y: null };

for (let index = 0; index < 2500; index++) {
    dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        color: "rgba(255,255,255," + Math.random() * 1 + ")",
        size: 4,
    });

}

const drawFrame = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dots.forEach(dot => {

        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x <= 0 || dot.x >= canvas.width) dot.vx *= -1;
        if (dot.y <= 0 || dot.y >= canvas.height) dot.vy *= -1;

        ctx.fillStyle = dot.color;
        ctx.fillRect(dot.x - 2, dot.y - 2, dot.size, dot.size);

        if (mouse.x !== null) {
            let dx = mouse.x - dot.x;
            let dy = mouse.y - dot.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 200) {
                ctx.strokeStyle = `rgba(255,255,255,${1 - distance / 200})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(dot.x, dot.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(drawFrame);
};

canvas.addEventListener("mousemove", (event) => {
    let rect = canvas.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

canvas.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
});

drawFrame();