let gameState = 0; // 0=開始, 1=遊戲, 2=失敗, 3=成功
let mazeImg;

// 起點區域
const START_X = 20, START_Y = 320;
const START_W = 80, START_H = 80;

// 終點區域
const END_X = 500, END_Y = 20;
const END_W = 80, END_H = 60;

function preload() {
  mazeImg = loadImage('maze.png');
}

function setup() {
  createCanvas(600, 400);
  textSize(30);
  textAlign(CENTER, CENTER);
  mazeImg.loadPixels(); // 預先載入像素，供碰撞判定使用
}
function draw() {
  background(255);

  if (gameState == 0) {
    drawStartScreen();
  } else if (gameState == 1) {
    drawGameScreen();
  } else if (gameState == 2) {
    drawLoseScreen();
  } else if (gameState == 3) {
    drawWinScreen();
  }
  
  console.log(gameState);
}

function drawStartScreen() {
  image(mazeImg, 0, 0);

  // 標記起點與終點
  textSize(20);
  fill(0, 150, 0);
  text("起點", START_X + START_W/2, START_Y + START_H/2);
  fill(255, 150, 0);
  text("終點", END_X + END_W/2, END_Y + END_H/2);

  // 說明文字
  fill(200, 255, 200, 200);
  rect(100, 150, 400, 100);
  fill(50);
  textSize(30);
  text("點擊「起點」開始遊戲", width/2, height/2);

  // 偵測點擊起點 → 切換到遊戲狀態
  if (mouseIsPressed &&
      mouseX > START_X && mouseX < START_X + START_W &&
      mouseY > START_Y && mouseY < START_Y + START_H) {
    noCursor();      // 隱藏滑鼠游標
    gameState = 1;   // ← 狀態切換！
  }
}

function drawGameScreen() {
  image(mazeImg, 0, 0);

  // 繪製標籤
  textSize(20);
  fill(0, 150, 0);
  text("起點", START_X + START_W/2, START_Y + START_H/2);
  fill(255, 150, 0);
  text("終點", END_X + END_W/2, END_Y + END_H/2);

  // 繪製玩家（跟隨滑鼠的小球）
  noStroke();
  fill(0, 0, 255);
  circle(mouseX, mouseY, 15);

  // 碰撞判定（利用圖片的 alpha 值）
  let px = mazeImg.get(mouseX, mouseY);
  if (px[3] > 20) {        // alpha > 20 = 碰到牆壁
    cursor();
    gameState = 2;          // ← 切換到失敗狀態！
  }

  // 勝利判定
  if (mouseX > END_X && mouseX < END_X + END_W &&
      mouseY > END_Y && mouseY < END_Y + END_H) {
    cursor();
    gameState = 3;          // ← 切換到成功狀態！
  }
}

function drawLoseScreen() {
  background(50, 0, 0);  // 深紅背景

  fill(255, 80, 80);
  textSize(60);
  text("失敗！", width/2, height/2 - 30);

  fill(200);
  textSize(20);
  text("點擊畫面重新開始", width/2, height/2 + 40);

  if (mouseIsPressed) {
    gameState = 0;  // ← 回到開始！
  }
}

function drawWinScreen() {
  background(0, 50, 0);  // 深綠背景

  fill(80, 255, 120);
  textSize(50);
  text("成功抵達終點！", width/2, height/2 - 30);

  fill(200);
  textSize(20);
  text("點擊畫面再來一次", width/2, height/2 + 40);

  if (mouseIsPressed) {
    gameState = 0;  // ← 回到開始！
  }
}