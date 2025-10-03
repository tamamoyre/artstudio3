// p5.js sketch for technological artist studio website
// Features black and white geometric shapes with rotating strokes

let shapes = [];
const numShapes = 15;
const minSize = 20;
const maxSize = 100;

function setup() {
  // Create canvas that fills the container
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('p5-container');
  
  // Set up initial shapes
  for (let i = 0; i < numShapes; i++) {
    shapes.push(new Shape());
  }
  
  // Use only black and white
  background(255);
  stroke(0);
  noFill();
}

function draw() {
  // Semi-transparent background for trail effect
  background(255, 15);
  
  // Update and display all shapes
  for (let shape of shapes) {
    shape.update();
    shape.display();
  }
}

// Resize canvas when window is resized
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// Shape class
class Shape {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(minSize, maxSize);
    this.rotation = random(TWO_PI);
    this.rotationSpeed = random(-0.02, 0.02);
    this.strokeWeight = random(0.5, 3);
    this.shapeType = floor(random(4)); // 0: circle, 1: square, 2: triangle, 3: line pattern
    this.moveSpeed = random(0.2, 1);
    this.direction = createVector(random(-1, 1), random(-1, 1)).normalize();
    this.lineCount = floor(random(3, 8)); // For line pattern
    this.lineSpacing = random(5, 15); // For line pattern
  }
  
  update() {
    // Rotate the shape
    this.rotation += this.rotationSpeed;
    
    // Move the shape
    this.x += this.direction.x * this.moveSpeed;
    this.y += this.direction.y * this.moveSpeed;
    
    // Bounce off edges
    if (this.x < 0 || this.x > width) {
      this.direction.x *= -1;
    }
    if (this.y < 0 || this.y > height) {
      this.direction.y *= -1;
    }
  }
  
  display() {
    push();
    translate(this.x, this.y);
    rotate(this.rotation);
    strokeWeight(this.strokeWeight);
    
    switch (this.shapeType) {
      case 0: // Circle
        ellipse(0, 0, this.size, this.size);
        // Add cross lines for visual interest
        line(-this.size/2, 0, this.size/2, 0);
        line(0, -this.size/2, 0, this.size/2);
        break;
        
      case 1: // Square
        rectMode(CENTER);
        rect(0, 0, this.size, this.size);
        // Add diagonal lines
        line(-this.size/2, -this.size/2, this.size/2, this.size/2);
        line(-this.size/2, this.size/2, this.size/2, -this.size/2);
        break;
        
      case 2: // Triangle
        triangle(
          0, -this.size/2,
          -this.size/2, this.size/2,
          this.size/2, this.size/2
        );
        // Add a line from top to center
        line(0, -this.size/2, 0, 0);
        break;
        
      case 3: // Line pattern
        for (let i = 0; i < this.lineCount; i++) {
          let offset = i * this.lineSpacing - (this.lineCount * this.lineSpacing) / 2;
          line(-this.size/2, offset, this.size/2, offset);
        }
        break;
    }
    
    pop();
  }
}