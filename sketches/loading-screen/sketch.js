var c2height = 400 / 2;
var c2width = 400 / 3;
var c3height = 400 / 2;
var c3width = 400 / 3;
var c2direction = 1;
var c3direction = 1;

function setup() {
    createCanvas(400, 400);
    noStroke();
}

function draw() {
    background(220);
    circle(400 / 3, 400 / 2, 25); 
    circle(c2width, c2height, 25); 
    circle(c3width, c3height, 25);
    if (c3width >= 2 * 400 / 3) {
        c3direction = -1;
    } 
    else if (c3width <= 400 / 3) {
        c3direction = 1;
    }

    if (c3direction == 1) {
        c3width += 1;
    } 
    else if (c3direction == -1) {
        c3width -= 1;
    }

    if (c3direction == -1 && c3width <= 400 / 2) {
        c2direction = -1;
    } 
    else if (c3direction == -1 && c3width > 400 / 2) {
        c2direction = 0; 
    } 
    else if (c2width <= 400 / 3) {
        c2direction = 1;
    } 
    else if (c2width >= 400 / 2) {
        c2direction = 0;
    }
  
    if (c2direction == 1) {
        c2width += 1; 
    } 
    else if (c2direction == -1) {
        c2width -= 1;
    }
}

function keyPressed() {
  if (key === 's') {
    saveGif('loading screen', 5);
  }
}
