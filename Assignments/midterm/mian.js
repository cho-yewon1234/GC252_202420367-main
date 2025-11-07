let vehicles = [];

function setup() {
  createCanvas(800, 600);

  for (let i = 0; i < 10; i++) {
    vehicles.push(new Vehicle(random(width), random(height)));
  }
}

function draw() {
  background(0, 119, 190);

  for (let vehicle of vehicles) {
    vehicle.flee(createVector(mouseX, mouseY));
    vehicle.update();
    vehicle.wrapCoordinates();
    vehicle.show();
  }

  fill(255, 0, 0);
  noStroke();
  circle(mouseX, mouseY, 16);
}
