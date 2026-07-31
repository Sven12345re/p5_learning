let canvasWidth = 400;
let canvasLength = 400;
let size = 2;
let faceX = canvasLength / 2;
let faceY = canvasWidth / 2;

let faceRadiusHorizontal = 80 * size;

function setup() {
  createCanvas(canvasWidth, canvasLength);
}

function draw() {
  frameRate(10);
  background("navy");

  fill("yellow");
  ellipse(faceX, faceY, faceRadiusHorizontal, 100 * size);

  eye(faceX - faceRadiusHorizontal / 5, faceY);
  eye(faceX + faceRadiusHorizontal / 5, faceY);
}

function eye(xPostion, yPosition) {
  fill("yellow");
  ellipse(xPostion, yPosition, 20 * size, 10 * size);

  fill("black");
  circle(xPostion, yPosition - frameCount, 5 * size);
}
