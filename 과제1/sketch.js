function setup() {
  createCanvas(600, 400);
  background(255);
  strokeWeight(2);

 //배경 블럭 사각형들
  fill('#BD1B0F'); 
  rect(0, 160, 300, 300);

  fill('#FFC107'); 
  rect(300, 300, 300, 300);

  fill('#1B278A');
  rect(300, 0, 300, 300);

  fill('#FFC107');
  quad(0, 300, 150, 300, 200, 360, 0, 400);
  
  fill(255, 0, 255);
  triangle(0, 0, 300, 0, 0, 300);

  fill('#025906');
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
  ellipse(300, 300, 230, 230);
}