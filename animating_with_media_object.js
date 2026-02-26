let flower1;
let flower2;
let flower3;
let water;
let garden;

let flowerY = 200;
let flowerSize = 20;

function preload() {
  flower1 = loadImage("/images/flower-1.png");
  flower2 = loadImage("/images/flower-2.png");
  flower3 = loadImage("/images/flower-3.png");
  water = loadImage("/images/Water.gif");
}

function setup() {
  createCanvas(400, 400);
  garden = createGraphics(400, 400);
  imageMode(CENTER);

  flower1.resize(100, 100);
  flower2.resize(100, 100);
  flower3.resize(100, 100);
  water.resize(50, 50);
  water.pause();
}

function draw() {
  background(255);
  drawStems();
  //growFlowers();
  image(garden, width / 2, width / 2);
  image(water, mouseX, mouseY);

  if (mouseIsPressed) {
    paintFlower(flower1, 50, 100);
    paintFlower(flower2, 150, 100);
    paintFlower(flower3, 250, 100);
  }
}
function mousePressed() {
  water.play();
}
function mouseReleased() {
  water.reset();
  water.pause();
}
function keyPressed() {
  if (key === "s") {
    saveGif("garden", 5);
  }
}
function paintFlower(img, x, y) {
  let sourceX = random(0, img.width);
  let sourceY = random(0, img.height);
  let c = img.get(sourceX, sourceY);
  garden.stroke(c);
  garden.strokeWeight(random(5, 10));
  garden.point(sourceX + x, sourceY + y);
}
function drawStems() {
  // Draw individual stems.
  stroke("brown");
  strokeWeight(3);
  line(100, 400, 100, flowerY);
  line(200, 400, 200, flowerY);
  line(300, 400, 300, flowerY);
}

function growFlowers() {
  // Draw the flower images.
  image(flower1, 100, flowerY, flowerSize, flowerSize);
  image(flower2, 200, flowerY, flowerSize, flowerSize);
  image(flower3, 300, flowerY, flowerSize, flowerSize);

  // Grow flowers while the mouse is pressed.
  if (mouseIsPressed) {
    if (flowerY > 100) {
      flowerY -= 1;
    }

    if (flowerSize < 20) {
      flowerSize += 1;
    }
  }
}
