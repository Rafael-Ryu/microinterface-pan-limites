let inicio;
let p = 0;
let drag = -1;

function setup() {
  let cnv = createCanvas(1000, 580);
  cnv.parent("container");
  textFont("Inter, -apple-system, sans-serif");
  inicio = millis();
  for (let i = 0; i < dados.length; i++) {
    dados[i].taxaLucro = (dados[i].receita - dados[i].perda) / dados[i].novo;
  }
}

function draw() {
  background(255);
  p = min((millis() - inicio) / 1200, 1);

  noStroke();
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(20);
  fill(26);
  text("Impacto de Limite por Clusters de Risco", 40, 30);

  textStyle(NORMAL);
  textSize(13);
  fill(110);
  text("Resultado da otimização linear de limites — Banco PAN", 40, 58);

  textAlign(LEFT, CENTER);
  textSize(11);
  fill(160);
  text("DECIL", 40, 110);
  text("PERFIL DE RISCO", 180, 110);
  text("LIMITE ATUAL", 420, 110);
  text("NOVO LIMITE", 620, 110);
  text("VARIAÇÃO (R$)", 840, 110);
  stroke(232);
  line(40, 128, 960, 128);
  noStroke();

  for (let i = 0; i < dados.length; i++) {
    linha(dados[i], 160 + i * 60, i === drag);
  }

  if (p >= 1) rodape();
}

function linha(d, y, ativo) {
  let r, g, b;
  if (d.risco === "Baixo Risco") { r = 33; g = 150; b = 243; }
  else if (d.risco === "Medio Risco") { r = 245; g = 158; b = 11; }
  else { r = 236; g = 64; b = 122; }

  if (ativo) {
    fill(245, 248, 252);
    rect(20, y - 28, 960, 56, 6);
  }

  fill(26);
  textSize(14);
  textStyle(BOLD);
  text(d.decil, 40, y);

  fill(r, g, b);
  circle(190, y, 11);

  fill(60);
  textStyle(NORMAL);
  text(d.risco, 208, y);

  fill(26);
  text("R$ " + formata(d.atual * p), 420, y - 8);
  text("R$ " + formata(d.novo * p), 620, y - 8);

  fill(243);
  rect(420, y + 8, 140, 6, 3);
  rect(620, y + 8, 140, 6, 3);

  fill(188, 192, 200);
  rect(420, y + 8, largura(d.atual), 6, 3);
  fill(r, g, b);
  let bw = largura(d.novo);
  rect(620, y + 8, bw, 6, 3);

  if (p >= 1) {
    stroke(r, g, b);
    strokeWeight(2);
    fill(255);
    circle(620 + bw, y + 11, 12);
    noStroke();
  }

  let v = d.novo - d.atual;
  if (v > 0) {
    fill(33, 150, 243, 255 * p);
    text("+R$ " + formata(v), 840, y);
  } else if (v < 0) {
    fill(236, 64, 122, 255 * p);
    text("−R$ " + formata(-v), 840, y);
  } else {
    fill(120, 120, 120, 255 * p);
    text("R$ 0", 840, y);
  }
}

function rodape() {
  stroke(232);
  line(40, 460, 960, 460);
  noStroke();

  let medio = 0;
  let lucro = 0;
  for (let i = 0; i < dados.length; i++) {
    medio += dados[i].novo;
    lucro += dados[i].taxaLucro * dados[i].novo;
  }
  medio /= dados.length;

  textAlign(LEFT, CENTER);
  textStyle(NORMAL);
  textSize(11);
  fill(160);
  text("LIMITE MÉDIO OFERTADO", 40, 490);
  text("LUCRO LÍQUIDO / CLIENTE / ANO", 320, 490);

  fill(26);
  textSize(16);
  textStyle(BOLD);
  text("R$ " + formata(medio), 40, 515);

  if (lucro >= 0) fill(33, 150, 243);
  else fill(236, 64, 122);
  text((lucro >= 0 ? "+R$ " : "−R$ ") + formata(Math.abs(lucro)), 320, 515);

  textAlign(RIGHT, CENTER);
  textSize(11);
  fill(160);
  text("arraste os círculos para simular outros limites", 960, 515);
}

function mousePressed() {
  if (p < 1) return;
  for (let i = 0; i < dados.length; i++) {
    let y = 160 + i * 60;
    if (mouseX >= 620 && mouseX <= 770 && mouseY >= y - 4 && mouseY <= y + 22) {
      drag = i;
      return;
    }
  }
}

function mouseDragged() {
  if (drag < 0) return;
  let rel = constrain(mouseX - 620, 0, 140);
  let v = (rel / 140) * 4500;
  v = Math.round(v / 50) * 50;
  if (v > 0 && v < 200) v = 200;
  dados[drag].novo = v;
}

function mouseReleased() {
  drag = -1;
}

function largura(v) {
  return (v / 4500) * 140 * p;
}

function formata(v) {
  return Math.round(v).toLocaleString("pt-BR");
}
