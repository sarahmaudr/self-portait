let floatShapes = [];
let waveBands = [];
let dust = [];

function setup() {
  createCanvas(900, 900);
  angleMode(RADIANS);
  noStroke();

  for (let i = 0; i < 16; i++) {
    floatShapes.push({
      x: random(width),
      y: random(height),
      w: random(80, 220),
      h: random(30, 110),
      a: random(TWO_PI),
      speed: random(0.001, 0.006),
      alpha: random(18, 55),
      type: random(["ellipse", "capsule", "ring"])
    });
  }

  for (let i = 0; i < 7; i++) {
    waveBands.push({
      y: random(height),
      h: random(50, 130),
      phase: random(TWO_PI),
      speed: random(0.003, 0.01),
      alpha: random(18, 35)
    });
  }

  for (let i = 0; i < 180; i++) {
    dust.push({
      x: random(width),
      y: random(height),
      s: random(1, 4),
      a: random(20, 70),
      drift: random(0.1, 0.5),
      phase: random(TWO_PI)
    });
  }
}

function draw() {
  drawBackground();
  drawSoftGlow();
  drawInstrumentCloud();
  drawPortrait();
  drawGoldenAccents();
  drawWaveBands();
  drawFloatShapes();
  drawDust();
}

function drawBackground() {
  for (let y = 0; y < height; y++) {
    let t = map(y, 0, height, 0, 1);
    let c = lerpColor(color(58, 34, 24), color(110, 68, 40), t);
    stroke(c);
    line(0, y, width, y);
  }
  noStroke();

  fill(120, 55, 35, 60);
  ellipse(width * 0.18, height * 0.78, 340, 300);

  fill(90, 50, 25, 50);
  ellipse(width * 0.8, height * 0.2, 360, 280);

  fill(170, 110, 60, 18);
  ellipse(width * 0.5, height * 0.5, 700, 700);
}

function drawSoftGlow() {
  fill(240, 190, 60, 24);
  ellipse(width * 0.5, height * 0.25, 420, 250);

  fill(255, 210, 120, 16);
  ellipse(width * 0.45, height * 0.55, 500, 300);

  fill(220, 160, 50, 12);
  ellipse(width * 0.62, height * 0.68, 320, 220);
}

function drawInstrumentCloud() {
  push();
  translate(width * 0.5, height * 0.35);

  drawPiano(-30, -120, 220, 80, -0.12);
  drawGuitar(-250, -110, 0.18, color(188, 133, 70));
  drawTrumpet(-210, -10, 0.05, color(210, 165, 35));
  drawDrums(0, 10, 1.0);
  drawHarp(-180, 165, 1.05);
  drawViolin(-300, 175, 0.95, color(135, 72, 35));
  drawSax(235, 145, 1.0, color(200, 150, 35));
  drawTambourine(280, -80, 1.0);
  drawSmallKeys(-305, 50, 0.8);
  drawHorn(150, 40, 1.0);
  pop();
}

function drawPortrait() {
  push();
  translate(width * 0.5, height * 0.72);

  // cheveux arrière
  fill(72, 36, 24);
  beginShape();
  vertex(-120, 110);
  bezierVertex(-145, 0, -125, -150, -65, -190);
  bezierVertex(-10, -225, 10, -225, 65, -190);
  bezierVertex(125, -145, 145, 0, 120, 110);
  bezierVertex(90, 155, -90, 155, -120, 110);
  endShape(CLOSE);

  // cou
  fill(232, 196, 172);
  rect(-22, -20, 44, 70, 12);

  // chandail
  fill(188, 26, 16);
  beginShape();
  vertex(-150, 180);
  bezierVertex(-120, 65, -85, 20, -55, 10);
  vertex(55, 10);
  bezierVertex(85, 20, 120, 65, 150, 180);
  endShape(CLOSE);

  // visage
  fill(238, 204, 182);
  ellipse(0, -80, 170, 210);

  // ombre visage
  fill(205, 165, 145, 35);
  ellipse(15, -70, 120, 170);

  // cheveux avant
  fill(78, 40, 28);
  beginShape();
  vertex(-95, 105);
  bezierVertex(-125, 0, -110, -120, -65, -175);
  bezierVertex(-55, -185, -45, -188, -35, -192);
  bezierVertex(-52, -125, -50, 5, -12, 120);
  endShape(CLOSE);

  beginShape();
  vertex(95, 105);
  bezierVertex(125, 0, 110, -120, 65, -175);
  bezierVertex(55, -185, 45, -188, 35, -192);
  bezierVertex(52, -125, 50, 5, 12, 120);
  endShape(CLOSE);

  // sourcils
  fill(72, 40, 28);
  rect(-52, -118, 36, 8, 4);
  rect(16, -118, 36, 8, 4);

  // yeux
  fill(255);
  ellipse(-34, -96, 32, 18);
  ellipse(34, -96, 32, 18);

  fill(60, 35, 28);
  ellipse(-34, -96, 12, 12);
  ellipse(34, -96, 12, 12);

  fill(255, 255, 255, 180);
  ellipse(-31, -99, 4, 4);
  ellipse(37, -99, 4, 4);

  // nez
  stroke(175, 130, 115, 120);
  strokeWeight(2);
  noFill();
  beginShape();
  vertex(0, -82);
  bezierVertex(3, -52, 7, -38, 2, -20);
  endShape();
  noStroke();

  // bouche
  fill(204, 126, 118);
  arc(0, 14, 54, 24, 0.1, PI - 0.1, CHORD);
  fill(232, 180, 170, 150);
  ellipse(0, 10, 48, 10);

  pop();
}

function drawGoldenAccents() {
  fill(250, 195, 55, 42);
  ellipse(width * 0.5, height * 0.15, 180, 180);

  fill(255, 220, 130, 24);
  ellipse(width * 0.33, height * 0.47, 220, 140);

  fill(240, 170, 50, 18);
  ellipse(width * 0.72, height * 0.56, 240, 160);
}

function drawWaveBands() {
  noStroke();

  for (let b of waveBands) {
    fill(255, 220, 140, b.alpha);
    beginShape();
    for (let x = -20; x <= width + 20; x += 20) {
      let yy = b.y + sin(x * 0.01 + frameCount * b.speed + b.phase) * 18;
      vertex(x, yy);
    }
    for (let x = width + 20; x >= -20; x -= 20) {
      let yy = b.y + b.h + sin(x * 0.013 + frameCount * b.speed * 1.2 + b.phase) * 12;
      vertex(x, yy);
    }
    endShape(CLOSE);
  }
}

function drawFloatShapes() {
  for (let s of floatShapes) {
    let x = s.x + sin(frameCount * s.speed + s.a) * 18;
    let y = s.y + cos(frameCount * s.speed * 1.3 + s.a) * 12;
    let rot = s.a + frameCount * s.speed * 0.4;

    push();
    translate(x, y);
    rotate(rot);

    if (s.type === "ellipse") {
      fill(255, 235, 180, s.alpha);
      ellipse(0, 0, s.w, s.h);
    }

    if (s.type === "capsule") {
      fill(210, 160, 70, s.alpha);
      rectMode(CENTER);
      rect(0, 0, s.w, s.h * 0.55, s.h * 0.3);
    }

    if (s.type === "ring") {
      noFill();
      stroke(255, 215, 120, s.alpha + 15);
      strokeWeight(2);
      ellipse(0, 0, s.w * 0.65, s.w * 0.65);
      noStroke();
    }

    pop();
  }
}

function drawDust() {
  noStroke();
  for (let d of dust) {
    let xx = d.x + sin(frameCount * 0.003 + d.phase) * d.drift * 10;
    let yy = d.y + cos(frameCount * 0.002 + d.phase) * d.drift * 6;
    fill(255, 240, 210, d.a);
    ellipse(xx, yy, d.s, d.s);
  }
}

// ---------- INSTRUMENTS ----------

function drawPiano(x, y, w, h, rot) {
  push();
  translate(x, y);
  rotate(rot);

  fill(132, 78, 42, 220);
  rect(0, 0, w, h, 14);

  fill(150, 92, 48, 220);
  rect(0, -28, w * 0.9, 34, 10);

  fill(240);
  rect(0, 12, w * 0.8, 26, 6);

  for (let i = -7; i <= 7; i++) {
    fill(20);
    rect(i * 12, 12, 5, 18, 2);
  }
  pop();
}

function drawGuitar(x, y, rot, c) {
  push();
  translate(x, y);
  rotate(rot);

  fill(c);
  ellipse(0, 0, 48, 70);
  ellipse(0, -35, 34, 44);
  rect(0, -88, 12, 88, 6);
  fill(70, 40, 25);
  ellipse(0, -14, 10, 10);

  stroke(255, 230, 180, 90);
  for (let i = -2; i <= 2; i++) {
    line(i * 2, -78, i * 2, 28);
  }
  noStroke();
  pop();
}

function drawTrumpet(x, y, rot, c) {
  push();
  translate(x, y);
  rotate(rot);
  fill(c);
  rect(0, 0, 110, 18, 8);
  ellipse(62, 0, 60, 50);
  rect(-30, -8, 30, 10, 4);
  pop();
}

function drawDrums(x, y, sc) {
  push();
  translate(x, y);
  scale(sc);

  fill(210, 65, 45);
  ellipse(0, 10, 95, 95);
  fill(240);
  ellipse(0, 10, 78, 78);

  fill(220, 70, 50);
  ellipse(-55, -30, 38, 28);
  ellipse(0, -42, 38, 28);
  ellipse(52, -30, 38, 28);

  fill(245, 225, 140);
  ellipse(-72, -70, 46, 12);
  ellipse(72, -70, 46, 12);

  stroke(190);
  line(-80, 58, -95, 88);
  line(80, 58, 95, 88);
  line(-30, 60, -18, 95);
  line(30, 60, 18, 95);
  noStroke();
  pop();
}

function drawHarp(x, y, sc) {
  push();
  translate(x, y);
  scale(sc);

  fill(205, 160, 35);
  beginShape();
  vertex(-55, 85);
  bezierVertex(-65, 10, -25, -55, 38, -95);
  vertex(52, -90);
  vertex(52, 85);
  endShape(CLOSE);

  fill(180, 135, 28);
  rect(48, -5, 18, 180, 8);

  stroke(255, 225, 140, 130);
  for (let i = 0; i < 10; i++) {
    let xx1 = map(i, 0, 9, -20, 38);
    let yy1 = map(i, 0, 9, -65, 75);
    line(xx1, yy1, 48, map(i, 0, 9, -80, 68));
  }
  noStroke();
  pop();
}

function drawViolin(x, y, sc, c) {
  push();
  translate(x, y);
  scale(sc);
  fill(c);
  ellipse(0, 38, 42, 90);
  ellipse(0, -18, 34, 62);
  rect(0, -86, 9, 85, 4);
  fill(60, 32, 22);
  rect(0, 77, 16, 24, 4);
  pop();
}

function drawSax(x, y, sc, c) {
  push();
  translate(x, y);
  scale(sc);
  stroke(c);
  strokeWeight(15);
  noFill();
  beginShape();
  vertex(-30, -60);
  bezierVertex(-5, -80, 20, -40, 5, 0);
  bezierVertex(-10, 35, 15, 65, 40, 75);
  endShape();
  noStroke();
  fill(c);
  ellipse(45, 78, 34, 18);
  pop();
}

function drawTambourine(x, y, sc) {
  push();
  translate(x, y);
  scale(sc);
  fill(245, 235, 220);
  ellipse(0, 0, 78, 78);
  fill(210, 175, 90);
  for (let a = 0; a < TWO_PI; a += PI / 4) {
    ellipse(cos(a) * 32, sin(a) * 32, 7, 7);
  }
  pop();
}

function drawSmallKeys(x, y, sc) {
  push();
  translate(x, y);
  scale(sc);
  fill(250, 240, 220);
  rect(0, 0, 80, 28, 5);
  for (let i = -3; i <= 3; i++) {
    fill(20);
    rect(i * 10, -3, 4, 12, 2);
  }
  pop();
}

function drawHorn(x, y, sc) {
  push();
  translate(x, y);
  scale(sc);
  fill(205, 155, 40);
  ellipse(0, 0, 88, 60);
  rect(-30, 0, 70, 18, 8);
  fill(170, 125, 32);
  ellipse(-40, 0, 24, 24);
  pop();
}

function mousePressed() {
  // légère variation poétique
  for (let s of floatShapes) {
    s.a = random(TWO_PI);
    s.speed = random(0.001, 0.006);
  }
}