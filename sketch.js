function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(135, 206, 235);
  if (mouseIsPressed === true) {
    fill(0);
  } else {
    fill(255);
  }

  circle(mouseX, mouseY, 100);

  fill("yellow");
  stroke("orange");
  strokeWeight(20);
  circle(550, 50, 100);

  fill("green");
  stroke(0);
  strokeWeight(1);
  rect(0, 200, 600, 200);
  textSize(75);
  text("🌸", 100, 250);
  text("🐞", 300, 250);
}
