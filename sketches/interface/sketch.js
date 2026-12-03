let slider1;
let slider2;
let slider3;

function setup() {
  createCanvas(400, 400);
  slider1 = createSlider(0, 255);
  slider1.position(72, 75);
  slider1.size(255);
  slider1.style('accent-color', 'white');

  slider2 = createSlider(0, 255);
  slider2.position(72, 125);
  slider2.size(255);
  slider2.style('accent-color', 'white');
  
  slider3 = createSlider(0, 255);
  slider3.position(72, 175);
  slider3.size(255);
  slider3.style('accent-color', 'white');
  
  slider4 = createSlider(0, 255);
  slider4.position(72, 225);
  slider4.size(255);
  slider4.style('accent-color', 'white');

  slider5 = createSlider(0, 255);
  slider5.position(72, 275);
  slider5.size(255);
  slider5.style('accent-color', 'white');
  
  slider6 = createSlider(0, 255);
  slider6.position(72, 325);
  slider6.size(255);
  slider6.style('accent-color', 'white');
}

function draw() {
  let g1 = slider1.value();
  let g2 = slider2.value();
  let g3 = slider3.value();
  let g4 = slider4.value();
  let g5 = slider5.value();
  let g6 = slider6.value();
  background((g1+g6)/2, (g3+g5)/2, (g4+g2)/2);
  textFont('Georgia', (g1 * 0.4));
  fill(255, 255, 255);
  text('family', 75, 73);
  
  textFont('Georgia', (g2 * 0.4));
  fill(255, 255, 255);
  text('friends', 75, 123);
  
  textFont('Georgia', (g3 * 0.4));
  fill(255, 255, 255);
  text('art', 75, 173);
  
  textFont('Georgia', (g4 * 0.4));
  fill(255, 255, 255);
  text('cringe content', 75, 223);
  
  textFont('Georgia', (g5 * 0.4));
  fill(255, 255, 255);
  text('travel', 75, 273);
  
  textFont('Georgia', (g6 * 0.4));
  fill(255, 255, 255);
  text('cooking', 75, 323);
}
