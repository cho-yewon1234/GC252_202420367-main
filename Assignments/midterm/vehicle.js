class Vehicle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.r = 25;
    this.maxSpeed = 5;
    this.maxForce = 0.1;
  }

  update() {
    this.vel.add(this.acc);
    this.vel.limit(this.maxSpeed);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  applyForce(force) {
    this.acc.add(force);
  }

  flee(target) {
    let desired = p5.Vector.sub(this.pos, target);
    desired.setMag(this.maxSpeed);
    let steering = p5.Vector.sub(desired, this.vel);
    steering.limit(this.maxForce);
    this.applyForce(steering);
  }

  wrapCoordinates() {
    if (this.pos.x > width + this.r) this.pos.x = -this.r;
    if (this.pos.x < -this.r) this.pos.x = width + this.r;
    if (this.pos.y > height + this.r) this.pos.y = -this.r;
    if (this.pos.y < -this.r) this.pos.y = height + this.r;
  }

  show() {
    let angle = this.vel.heading();
    push();
    translate(this.pos.x, this.pos.y);
    rotate(angle);

    noStroke();
    fill(255, 150, 50);
    ellipse(0, 0, this.r * 2, this.r);

    fill(255, 120, 30);
    triangle(
      -this.r,
      0,
      -this.r * 1.5,
      -this.r * 0.5,
      -this.r * 1.5,
      this.r * 0.5
    );

    fill(0);
    circle(this.r * 0.5, -this.r * 0.2, this.r * 0.2);

    pop();
  }
}
