let startFrame;
let c1, c2, c3, c4, c5, c6;
let ellipseSize = 20;

function setup() {
createCanvas(600, 400);
strokeWeight(2);
  
startFrame = frameCount;
 makeRandomColors();
}

function draw() {
  background(255);

  let elapsedFrames = frameCount - startFrame; 
  console.log(elapsedFrames);

  if (elapsedFrames > 100) {
    makeRandomColors();
    startFrame = frameCount;
  }

  fill(c1);
  rect(0, 160, 300, 300);

  fill(c2);
  rect(300, 300, 300, 300);

  fill(c3);
  rect(300, 0, 300, 300);
  
  fill(c4);
  triangle(0, 0, 300, 0, 0, 300);
  
  fill(c5);
  quad(0, 300, 150, 300, 200, 360, 0, 400);
  
  fill(c6);
  triangle(600, 600, 300, 600, 600, 300);

  stroke('#000000');
  strokeWeight(10);
  line(450, 0,450, 400);
  
  stroke('#000000');
  strokeWeight(8);
  line(0, 300, 600, 300);
  
  strokeWeight(2);
  stroke(0)
  fill(0, 0, 0); 
  ellipse(300, 300, ellipseSize, ellipseSize);

if (ellipseSize < 230) {
    ellipseSize += 1;
} else {
    ellipseSize = 20;
}
  }

function makeRandomColors() {
  function rc() {
    return random(255);
  }
  c1 = color(rc(), rc(), rc());
  c2 = color(rc(), rc(), rc());
  c3 = color(rc(), rc(), rc());
  c4 = color(rc(), rc(), rc());
  c5 = color(rc(), rc(), rc());
  c6 = color(rc(), rc(), rc());
}
function keyPressed() {  if (key === 's') {    saveGif('mySketch', 10);  }} 
