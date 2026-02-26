let flower = {
  x: 200,
  y: 100,
  emoji: "🌸",
};

let flowers = [];

function setup() {
  createCanvas(400, 400);
  flowerPower();
}

function draw() {
  background("lightblue");

  for (let flower of flowers) {
    drawFlower(flower);
  }

  updateAndDrawFlowers();
}

function createFlower() {
  let flower = {
    x: random(20, 380),
    y: random(20, 380),
    size: random(20, 75),
    lifespan: random(255, 300),
    color: color(random(255), random(255), random(255)),
  };

  return flower;
}

function drawFlower(flower) {
  noStroke();
  fill(flower.color);

  ellipse(flower.x, flower.y, flower.size / 2, flower.size);
  ellipse(flower.x, flower.y, flower.size, flower.size / 2);

  fill(255, 204, 0);
  circle(flower.x, flower.y, flower.size / 2);
}

function flowerPower() {
  for (let i = 0; i < 20; i++) {
    let flower = createFlower();
    flowers.push(flower);
  }
}

function updateAndDrawFlowers() {
  for (let flower of flowers) {
    drawFlower(flower);
    flower.size *= 0.99;
    flower.lifespan -= 1;

    if (flower.lifespan <= 0) {
      flowers.splice(i, 1);
    }
  }
}

function mousePressed() {
  let flower = createFlower();

  flower.x = mouseX;
  flower.y = mouseY;

  flowers.push(flower);
}
