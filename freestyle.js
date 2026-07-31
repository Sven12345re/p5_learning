let canvasWidth = 400;
let canvasLength = 400;
let size = 3;
let faceX = canvasLength / 2;
let faceY = canvasWidth / 2;
let faceRadiusHorizontal = 80 * size;
let leftEyeX = faceX - faceRadiusHorizontal / 5;
let rightEyeX = faceX + faceRadiusHorizontal / 5;
let eyeY = faceY;
let eyeYRadius = 10 * size;

function setup() {
  createCanvas(canvasWidth, canvasLength);
}

function draw() {
  frameRate(10);
  background("navy");

  fill("yellow");
  ellipse(faceX, faceY, faceRadiusHorizontal, 100 * size);

  eye(leftEyeX, eyeY);
  eye(rightEyeX, eyeY);
}

function eye(xPostion, yPosition) {
  fill("yellow");
  ellipse(xPostion, yPosition, 20 * size, eyeYRadius);

  if (eyeY - eyeYRadius / 2 <= yPosition - frameCount) {
    fill("black");
    circle(xPostion, yPosition - frameCount, 5 * size);
  }
}
