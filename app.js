const http = require('http');
const port = process.env.PORT || 3000;

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Node Galaxy</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      height: 100vh;
      background: radial-gradient(circle at top, #0f2027, #203a43, #2c5364);
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      color: #fff;
      font-family: 'Segoe UI', system-ui;
      overflow: hidden;
    }
    h1 {
      font-size: 3rem;
      margin: 0;
      text-shadow: 0 0 20px #00eaff;
      animation: glow 2s ease-in-out infinite alternate;
    }
    p {
      margin: 10px 0 25px;
      font-size: 1.1rem;
      opacity: 0.9;
    }
    @keyframes glow {
      from { text-shadow: 0 0 10px #00eaff; }
      to { text-shadow: 0 0 25px #00ffff, 0 0 40px #00eaff; }
    }
    #clock {
      font-size: 2rem;
      margin-bottom: 20px;
      letter-spacing: 2px;
      color: #00ffff;
      text-shadow: 0 0 10px #00ffff;
    }
    button {
      padding: 12px 30px;
      border: none;
      background: linear-gradient(45deg, #00eaff, #00ff88);
      border-radius: 30px;
      color: #003344;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    button:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 15px rgba(0,255,255,0.4);
    }
    canvas {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
    }
  </style>
</head>
<body>
  <canvas id="stars"></canvas>
  <h1> Hello World</h1>
  <div id="clock">--:--:--</div>
  <button onclick="alert(' hello ')">Button</button>

  <script>
    // live clock
    function updateClock(){
      const now = new Date();
      document.getElementById('clock').textContent = 
        now.toLocaleTimeString('en-US', { hour12: false });
    }
    setInterval(updateClock, 1000);
    updateClock();

    // animated starfield
    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');
    let stars = [];
    function resize() {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      stars = Array.from({length: 150}, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.5,
        s: Math.random() * 0.8 + 0.2
      }));
    }
    window.addEventListener('resize', resize);
    resize();

    function draw() {
      ctx.fillStyle = 'rgba(15,32,39,0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ffff';
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI*2);
        ctx.fill();
        star.y += star.s;
        if (star.y > innerHeight) star.y = 0;
      });
      requestAnimationFrame(draw);
    }
    draw();
  </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(port, () => {
  console.log(` Node Galaxy running at port ${port}`);
});
