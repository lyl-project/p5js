let bodyX = 170;
let bodyY = 280;
let bodySpeed = 1;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background("#FBF6C6");

  // 랜덤 음표 색
  let noteColor = "#8BC34A";
  let r = random(255);
  let g = random(255);
  let b = random(255);

  if (mouseIsPressed) {
    noteColor = color(r, g, b);
  }

  // 왼쪽 음표
  fill(noteColor);
  noStroke();
  ellipse(64, 240, 20, 20);
  ellipse(114, 240, 20, 20);

  stroke(noteColor);
  strokeWeight(8);
  line(70, 240, 70, 180);
  line(120, 240, 120, 180);
  strokeWeight(10);
  line(72, 180, 118, 180);

  // 오른쪽 음표
  fill(noteColor);
  noStroke();
  ellipse(466, 100, 20, 20);
  ellipse(516, 100, 20, 20);
  stroke(noteColor);
  strokeWeight(8);
  line(472, 100, 472, 40);
  line(521, 100, 521, 40);
  strokeWeight(10);
  line(474, 40, 519, 40);

  // 뒷머리
  stroke(0);
  strokeWeight(1);
  fill(0);
  rect(216, 200, 172, 400);

  // 귀
  fill("#f4d9cb");
  ellipse(215, 178, 40, 50);
  ellipse(385, 178, 40, 50);

  // 키보드 입력으로 몸통 이동
  if (keyIsPressed) {
    if (keyCode === LEFT_ARROW) bodyX -= bodySpeed;
    if (keyCode === RIGHT_ARROW) bodyX += bodySpeed;
    if (keyCode === UP_ARROW) bodyY -= bodySpeed;
    if (keyCode === DOWN_ARROW) bodyY += bodySpeed;
  }

  // 몸통
  fill("#ED5348");
  rect(bodyX, bodyY, 265, 230, 95);
  stroke(0);
  strokeWeight(3);
  line(bodyX + 45, bodyY + 70, bodyX + 45, bodyY + 120);
  line(bodyX + 220, bodyY + 70, bodyX + 220, bodyY + 120);

  fill("#696378");
  strokeWeight(1);
  ellipse(bodyX + 130, bodyY + 55, 20, 20);
  ellipse(bodyX + 130, bodyY + 95, 20, 20);

  // 목
  fill("#f4d9cb");
  strokeWeight(1);
  rect(270, 210, 60, 97, 180);

  // 얼굴
  stroke(0);
  fill("#f4d9cb");
  ellipse(300, 160, 185, 185);

  // 눈
  fill(0);
  ellipse(270, 180, 15, 20);
  ellipse(330, 180, 15, 20);
  strokeWeight(3);
  line(275, 168, 268, 180);
  line(335, 168, 328, 180);

  // 코
  stroke("#F46F44");
  triangle(299, 200, 301, 200, 300, 198);

  // 입
  noFill();
  stroke("#EA5222");
  strokeWeight(4);
  arc(300, 218, 30, 15, 0, PI);

  // 앞머리
  stroke(0);
  strokeWeight(1);
  fill(0);
  arc(300, 160, 185, 185, PI, 0);
  fill("#f4d9cb");
  noStroke();
  triangle(260, 160, 275, 160, 268, 130);
  triangle(330, 160, 350, 160, 343, 130);

  // 이어폰
  fill(255);
  noStroke();
  ellipse(205, 190, 10, 20);
  ellipse(395, 190, 10, 20);

  strokeWeight(3);
  stroke(255);
  line(205, 188, 300, 330);
  line(300, 330, 260, 400);
  line(395, 188, 300, 330);
  rect(295, 330, 10, 10);

}  // Save a 5-second gif when the user presses the 's' key.
function keyPressed() {  if (key === 's') {    saveGif('mySketch', 10);  }} 
