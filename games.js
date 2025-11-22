const canvas=document.getElementById('gameCanvas;') 
const helicopterImg=new Image();
helicopterImg.src='/images/helicopter.png';
const obstacleImg=new Image();
obstacleImg.src='/images/obstacle.png';
const ctx= canvas.getContext('2d')
canvas.width=400;
canvas.height=600;
let helicopter={x:100, y:100, width:50, height:30, speed:2, velocity:0, gravity:0.1};
let obstacles=20;
let score=0;
function update() {
    ctx.ClearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle='blue';
    ctx.fillRect(helicopter.x, helicopter.y, helicopter.width, helicopter.height);
    helicopter.velocity += helicopter.gravity;
    helicopter.y += helicopter.velocity;
    if(helicopter.y + helicopter.height > canvas.height) {alert('Game Over! Score: ' + score); helicopter.y=100; helicopter.velocity=0; score=0;}
    obstacles.forEach((obstacle, index) => {
        obstacle.x -= 3;
        if(obstacle.x + obstacle.width < 0) {obstacles.splice(index, 1); score++;}
        ctx.fillStyle='green';
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
    requestAnimationFrame(update);
}
document.addEventListener('keydown', (e) => {
    if(e.code === 'Space') {helicopter.velocity = -2;}
});
setInterval(() => {
    let obstacleHeight = Math.random() * 200 + 50;
    let gap = 150;
    obstacles.push({x: canvas.width, y: 0, width: 30, height: obstacleHeight});
    obstacles.push({x: canvas.width, y: obstacleHeight + gap, width: 30, height: canvas.height - (obstacleHeight + gap)});
}, 2000);
update();