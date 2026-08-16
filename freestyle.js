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
let pupilYPostion = 0;
let pupilYSize = 5 * size;
let zoomOutSpeed = 0.03;

function setup() {
  createCanvas(canvasWidth, canvasLength);
}

function draw() {
  faceRadiusHorizontal = 80 * size;
  eyeYRadius = 10 * size;
  leftEyeX = faceX - faceRadiusHorizontal / 5;
  rightEyeX = faceX + faceRadiusHorizontal / 5;
  frameRate(7);

  background("navy");

  fill("yellow");
  ellipse(faceX, faceY, faceRadiusHorizontal, 100 * size);

  eye(leftEyeX, eyeY);
  eye(rightEyeX, eyeY);
}

function eye(xPostion, yPosition) {
  fill("yellow");
  ellipse(xPostion, yPosition, 20 * size, eyeYRadius);
  if (eyeY - (eyeYRadius - 5 * size) / 2 <= yPosition - frameCount) {
    fill("black");
    pupilYPostion = yPosition - frameCount;
    circle(xPostion, pupilYPostion, 5 * size);
    console.log(pupilYPostion);
    if (pupilYPostion < 195) {
      size -= zoomOutSpeed;
    }
  } else {
    if (pupilYSize >= 0) {
      fill("black");
      ellipse(xPostion, pupilYPostion, 5 * size, pupilYSize);
      pupilYSize -= 0.5;
      pupilYPostion -= 0.1;
    }
    if (size > 2) {
      size -= zoomOutSpeed;
    }
  }
}
