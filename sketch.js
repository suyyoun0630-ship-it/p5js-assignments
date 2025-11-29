let faceX = 300;
let faceY = 200;
let bgColor;
let blink = false;
let blinkStart = 0;
let smiling = false;

// 하트 하나만 표현
let heartX = 300;
let heartY = 0;
let heartSize = 0;
let heartVisible = false;
let heartColor;

function setup() {
  createCanvas(600, 400);
  bgColor = color(255, 185, 190);
  //saveGif("caricature", 10);
}

function draw() {
  background(bgColor);

  // ===== 하트 애니메이션 (하트 하나만 표시) =====
  if (heartVisible) {
    drawHeart(heartX, heartY, heartSize, heartColor);
    heartY -= 2;
    heartSize += 0.3;
    if (heartY < -20) {
      heartVisible = false;
    }
  }

  // 얼굴
  fill(255, 224, 189); 
  noStroke();
  ellipse(faceX, faceY, 180, 220);

  // 머리카락
  fill(255, 230, 120);
  ellipse(faceX - 20, faceY + 80, 220, 280);
  ellipse(faceX - 80, faceY, 80, 200);
  ellipse(faceX + 80, faceY, 80, 200);
  ellipse(faceX, faceY - 80, 200, 150);

  // 얼굴 다시 덮기
  fill(255, 224, 189);
  ellipse(faceX, faceY, 180, 220);

  // === 웃을 때 홍조 ===
  if (smiling) {
    noStroke();
    fill(255, 150, 160, 150);
    ellipse(faceX - 55, faceY + 10, 35, 20);
    ellipse(faceX + 55, faceY + 10, 35, 20);
  }

  // 눈
let eyeOffsetX = constrain(mouseX - faceX, -10, 10);
let eyeOffsetY = constrain(mouseY - faceY, -8, 8);

fill(255);
ellipse(faceX - 35, faceY - 10, 40, 25);
ellipse(faceX + 35, faceY - 10, 40, 25);

fill(0);
if (!blink) {
  ellipse(faceX - 35 + eyeOffsetX / 5, faceY - 10 + eyeOffsetY / 5, 18, 18);
  ellipse(faceX + 35 + eyeOffsetX / 5, faceY - 10 + eyeOffsetY / 5, 18, 18);
} else {
  stroke(0);
  strokeWeight(4);
  line(faceX - 55, faceY - 10, faceX - 15, faceY - 10);
  line(faceX + 15, faceY - 10, faceX + 55, faceY - 10);
}

  // 코
  stroke(150, 100, 80);
  strokeWeight(2);
  line(faceX, faceY, faceX - 5, faceY + 30);
  line(faceX - 5, faceY + 30, faceX + 5, faceY + 30);

  // 입
  noFill();
  stroke(180, 50, 80);
  strokeWeight(3);
  if (smiling) {
    arc(faceX, faceY + 50, 70, 40, 0, PI);
  } else {
    arc(faceX, faceY + 50, 40, 20, 0, PI);
  }

  // 목
  noStroke();
  fill(255, 224, 189);
  rect(faceX - 30, faceY + 70, 60, 40, 10);

  // 과잠
  fill(80);
  rect(faceX - 80, faceY + 80, 140, 120, 20);
  rect(faceX - 90, faceY + 70, 70, 100);
  rect(faceX + 20, faceY + 70, 70, 100);

  stroke(0);
  strokeWeight(2);
  line(faceX, faceY + 90, faceX, faceY + 190);

  // S 로고
  textAlign(CENTER, CENTER);
  textSize(32);
  fill(255, 255, 0);
  noStroke();
  text("S", faceX - 40, faceY + 110);

  // 손
  fill(255, 224, 189);
  noStroke();
  rect(faceX - 90, faceY + 160, 40, 40);
  rect(faceX + 50, faceY + 160, 40, 40);

  // 눈 깜빡임 종료
  if (blink && millis() - blinkStart > 300) blink = false;
}

// ♥ 하트 그리기 함수
function drawHeart(x, y, size, col) {
  push();
  fill(col);
  noStroke();
  translate(x, y);
  beginShape();
  vertex(0, -size / 4);
  bezierVertex(size / 2, -size, size, size / 4, 0, size);
  bezierVertex(-size, size / 4, -size / 2, -size, 0, -size / 4);
  endShape(CLOSE);
  pop();
}

// 마우스 클릭 시
function mousePressed() {
  bgColor = color(random(245, 255), random(170, 200), random(180, 210));
  heartVisible = true;
  heartX = faceX;
  heartY = faceY - 30;
  heartSize = 15;
  heartColor = color(random(230,255), random(100,180), random(150,220));
}

// 키보드 입력
function keyPressed() {
  if (keyCode === LEFT_ARROW) faceX -= 10;
  if (keyCode === RIGHT_ARROW) faceX += 10;
  if (keyCode === UP_ARROW) faceY -= 10;
  if (keyCode === DOWN_ARROW) faceY += 10;

  if (key === ' ') {
    blink = true;
    blinkStart = millis();
  }

  if (key === 's' || key === 'S') {
    smiling = !smiling;
  }
}