import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("docs/playbooks/img");
fs.mkdirSync(OUT, { recursive: true });

const C = {
  red: "#d32f2f",
  blue: "#1565c0",
  green: "#2e7d32",
  yellow: "#f9a825",
  orange: "#ef6c00",
  purple: "#6a1b9a",
  teal: "#00838f",
  brown: "#5d4037",
  dark: "#263238",
  ink: "#1b1b1b",
  muted: "#777777",
  board: "#f7f7f7",
  boardLine: "#cfcfcf",
  hole: "#e8c95a",
  holeStroke: "#c9a63a",
  gold: "#d4af37",
  pico: "#1b7f3a",
  picoDark: "#0f5726",
  picoLight: "#43a047",
  pcb: "#1565c0",
  pcbDark: "#0d47a1",
  metal: "#b0bec5",
  white: "#ffffff",
};

const W = 1400;
const H = 760;

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function text(x, y, value, size = 14, anchor = "middle", fill = C.ink, weight = "normal") {
  return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}" font-family="Arial, Helvetica, sans-serif">${esc(value)}</text>`;
}

function pinText(x, y, value, color, size = 15, anchor = "middle") {
  return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="bold" stroke="#ffffff" stroke-width="4" paint-order="stroke" font-family="Arial, Helvetica, sans-serif">${esc(value)}</text>`;
}

function rect(x, y, width, height, rx = 0, fill = "none", stroke = "none", strokeWidth = 0) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
}

function circle(x, y, r, fill, stroke = "none", strokeWidth = 0) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
}

function line(x1, y1, x2, y2, color, width = 2, dash = "") {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
}

function wire(d, color, width = 7) {
  return `<path d="${d}" fill="none" stroke="#000000" stroke-opacity="0.14" stroke-width="${width + 4}" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function hole(x, y) {
  return rect(x - 4, y - 4, 8, 8, 2, C.hole, C.holeStroke, 1);
}

function labelBox(x, y, width, height, value, color, size = 15) {
  return rect(x, y, width, height, 6, C.white, color, 2) +
    text(x + width / 2, y + height / 2 + size * 0.35, value, size, "middle", color, "bold");
}

function leader(x1, y1, x2, y2, color, width = 2) {
  return line(x1, y1, x2, y2, color, width) + circle(x2, y2, 3.5, color);
}

function title(kicker, subtitle) {
  return text(90, 50, kicker, 30, "start", C.dark, "bold") +
    text(90, 80, subtitle, 17, "start", C.muted);
}

function legend(items, x = 90, y = 700) {
  const parts = [rect(x - 12, y - 24, 1220, 46, 10, "#fafafa", "#dddddd", 1)];
  let cursor = x;
  for (const [label, color] of items) {
    parts.push(line(cursor, y, cursor + 28, y, color, 6));
    parts.push(text(cursor + 34, y + 5, label, 14, "start", C.ink));
    cursor += 34 + label.length * 7.4 + 26;
  }
  return parts.join("");
}

function highlight(x, y, width, height, color) {
  return rect(x, y, width, height, 12, "none", color, 4) +
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="10 7"/>`;
}

function breadboard() {
  const parts = [];
  parts.push(rect(80, 170, 1240, 480, 18, C.board, C.boardLine, 3));
  parts.push(rect(110, 185, 1180, 450, 10, "#fbfbfb", "#e3e3e3", 1));

  const rails = [
    { y: 205, color: C.red, sign: "+" },
    { y: 225, color: C.blue, sign: "−" },
    { y: 560, color: C.red, sign: "+" },
    { y: 580, color: C.blue, sign: "−" },
  ];
  for (const rail of rails) {
    for (let x = 120; x <= 1280; x += 22) {
      parts.push(hole(x, rail.y - 11));
      parts.push(hole(x, rail.y + 11));
    }
    parts.push(`<line x1="110" y1="${rail.y}" x2="1290" y2="${rail.y}" stroke="${rail.color}" stroke-width="5" opacity="0.85"/>`);
    parts.push(text(95, rail.y + 7, rail.sign, 24, "middle", rail.color, "bold"));
    parts.push(text(1305, rail.y + 7, rail.sign, 24, "middle", rail.color, "bold"));
  }

  parts.push(rect(120, 345, 1160, 20, 8, "#e2e2e2"));

  for (let c = 0; c < 50; c += 1) {
    const x = 130 + c * 22;
    for (let r = 0; r < 5; r += 1) parts.push(hole(x, 260 + r * 20));
    for (let r = 0; r < 5; r += 1) parts.push(hole(x, 370 + r * 20));
  }

  for (let c = 0; c < 50; c += 5) {
    const x = 130 + c * 22;
    parts.push(text(x, 252, String(c + 1), 11, "middle", C.muted));
    parts.push(text(x, 472, String(c + 1), 11, "middle", C.muted));
  }

  const rowsTop = ["A", "B", "C", "D", "E"];
  const rowsBottom = ["F", "G", "H", "I", "J"];
  rowsTop.forEach((row, i) => {
    parts.push(text(112, 264 + i * 20, row, 11, "middle", C.muted));
    parts.push(text(1308, 264 + i * 20, row, 11, "middle", C.muted));
  });
  rowsBottom.forEach((row, i) => {
    parts.push(text(112, 374 + i * 20, row, 11, "middle", C.muted));
    parts.push(text(1308, 374 + i * 20, row, 11, "middle", C.muted));
  });

  return parts.join("");
}

function pico() {
  const parts = [];
  parts.push(rect(118, 256, 448, 148, 10, C.picoDark));
  parts.push(rect(124, 262, 436, 136, 8, C.pico));
  parts.push(rect(150, 278, 384, 104, 6, C.picoLight, "none", 0));

  parts.push(rect(96, 306, 30, 48, 5, C.metal, "#78909c", 2));
  parts.push(rect(101, 312, 20, 36, 3, "#546e7a"));

  parts.push(rect(124, 256, 436, 12, 3, C.hole, C.holeStroke, 1));
  parts.push(rect(124, 392, 436, 12, 3, C.hole, C.holeStroke, 1));

  for (let i = 0; i < 20; i += 1) {
    const x = 130 + i * 22;
    parts.push(rect(x - 4, 258, 8, 8, 2, C.gold));
    parts.push(rect(x - 4, 394, 8, 8, 2, C.gold));
  }

  parts.push(rect(300, 310, 74, 60, 6, "#212121", "#000000", 2));
  parts.push(rect(320, 330, 34, 20, 2, "#424242"));
  parts.push(circle(140, 272, 4, C.white));

  parts.push(text(346, 382, "Raspberry Pi Pico", 15, "middle", C.white, "bold"));
  parts.push(text(346, 290, "USB", 10, "middle", C.white, "bold"));
  return parts.join("");
}

function sensor(highlighted = false) {
  const parts = [];
  parts.push(rect(776, 245, 168, 91, 12, C.pcbDark));
  parts.push(rect(782, 251, 156, 79, 10, C.pcb));
  parts.push(circle(820, 288, 21, "#cfd8dc", "#78909c", 3));
  parts.push(circle(820, 288, 10, "#78909c"));
  parts.push(circle(900, 288, 21, "#cfd8dc", "#78909c", 3));
  parts.push(circle(900, 288, 10, "#78909c"));
  parts.push(rect(850, 258, 20, 12, 2, C.gold));
  parts.push(rect(850, 314, 20, 12, 2, C.gold));

  for (const x of [800, 840, 880, 920]) {
    parts.push(line(x, 332, x, 340, C.gold, 4));
    parts.push(rect(x - 3, 336, 6, 8, 1, C.gold));
  }

  parts.push(labelBox(772, 348, 176, 26, "VCC   TRIG   ECHO   GND", C.pcbDark, 13));
  parts.push(text(860, 265, "HC-SR04", 15, "middle", C.white, "bold"));

  if (highlighted) parts.push(highlight(770, 239, 180, 143, C.orange));
  return parts.join("");
}

function resistors() {
  const parts = [];
  parts.push(text(735, 370, "1k", 15, "middle", C.dark, "bold"));
  parts.push(rect(700, 380, 70, 18, 8, "#f5e6c8", "#bcaaa4", 2));
  for (const [x, color] of [[710, "#5d4037"], [720, "#000000"], [730, "#d32f2f"], [748, "#d4af37"]]) {
    parts.push(rect(x, 382, 5, 14, 1, color));
  }
  parts.push(line(700, 389, 690, 408, C.green, 4));
  parts.push(line(770, 389, 780, 389, C.green, 4));

  parts.push(text(735, 418, "2k", 15, "middle", C.dark, "bold"));
  parts.push(rect(700, 428, 70, 18, 8, "#f5e6c8", "#bcaaa4", 2));
  for (const [x, color] of [[710, "#d32f2f"], [720, "#000000"], [730, "#d32f2f"], [748, "#d4af37"]]) {
    parts.push(rect(x, 430, 5, 14, 1, color));
  }
  parts.push(line(700, 437, 690, 408, C.green, 4));
  parts.push(line(770, 437, 778, 437, C.blue, 4));

  parts.push(circle(690, 408, 6, C.green));
  parts.push(text(672, 396, "NODO", 12, "middle", C.green, "bold"));
  return parts.join("");
}

function audioModule(highlighted = false) {
  const parts = [];
  parts.push(rect(996, 245, 208, 91, 12, C.pcbDark));
  parts.push(rect(1002, 251, 196, 79, 10, C.pcb));
  parts.push(rect(1142, 257, 44, 16, 3, "#263238"));
  parts.push(rect(1148, 261, 30, 8, 1, C.gold));
  parts.push(circle(1174, 305, 14, "#37474f", "#000000", 2));
  parts.push(circle(1174, 305, 6, C.metal));
  parts.push(rect(1030, 285, 54, 32, 4, "#212121"));
  parts.push(rect(1038, 292, 38, 18, 2, "#424242"));

  for (const x of [1020, 1060, 1100, 1140]) {
    parts.push(line(x, 332, x, 340, C.gold, 4));
    parts.push(rect(x - 3, 336, 6, 8, 1, C.gold));
  }

  parts.push(labelBox(996, 348, 208, 26, "VCC   GND   RX   TX", C.pcbDark, 13));
  parts.push(text(1215, 300, "YX5300", 16, "start", C.pcbDark, "bold"));

  if (highlighted) parts.push(highlight(990, 239, 220, 143, C.orange));
  return parts.join("");
}

function speaker(highlighted = false) {
  const parts = [];
  parts.push(rect(1215, 82, 130, 118, 12, "#eceff1", "#90a4ae", 2));
  parts.push(circle(1266, 141, 36, "#cfd8dc", "#78909c", 3));
  parts.push(circle(1266, 141, 16, "#78909c"));
  parts.push(rect(1300, 120, 24, 42, 4, "#cfd8dc", "#78909c", 2));
  parts.push(text(1280, 222, "Speaker", 16, "middle", C.dark, "bold"));
  if (highlighted) parts.push(highlight(1208, 75, 145, 132, C.orange));
  return parts.join("");
}

function servo(highlighted = false) {
  const parts = [];
  parts.push(rect(996, 418, 120, 98, 10, C.pcbDark));
  parts.push(rect(1002, 424, 108, 86, 8, C.pcb));
  parts.push(rect(976, 428, 22, 78, 4, "#90a4ae"));
  parts.push(rect(1110, 428, 22, 78, 4, "#90a4ae"));
  parts.push(circle(1052, 446, 16, C.white, "#607d8b", 2));
  parts.push(rect(1046, 430, 12, 12, 2, "#607d8b"));
  parts.push(rect(1030, 456, 44, 36, 4, "#263238"));
  parts.push(text(1056, 534, "Servo SG90", 16, "middle", C.pcbDark, "bold"));

  parts.push(rect(890, 442, 82, 16, 4, "#eceff1", "#90a4ae", 2));
  for (const [x, color] of [[900, C.orange], [930, C.red], [960, C.brown]]) {
    parts.push(circle(x, 450, 5, color));
    parts.push(line(x, 450, 996, 466, color, 5));
  }

  if (highlighted) parts.push(highlight(884, 412, 250, 130, C.orange));
  return parts.join("");
}

function boardMapLabels() {
  return [
    labelBox(150, 96, 210, 34, "Linea ROSSA = +5V", C.red, 16),
    leader(255, 130, 255, 205, C.red),
    labelBox(380, 96, 210, 34, "Linea BLU = GND", C.blue, 16),
    leader(485, 130, 485, 225, C.blue),
    labelBox(650, 96, 250, 34, "Canale centrale", C.muted, 16),
    leader(775, 130, 775, 355, C.muted),
    labelBox(900, 96, 300, 34, "Fori: ogni riga da 5 è collegata", C.muted, 16),
    leader(1050, 130, 1050, 300, C.muted),
  ].join("");
}

const baseTop = (opts = {}) => {
  const parts = [breadboard()];
  if (opts.pico !== false) parts.push(pico());
  if (opts.sensor) parts.push(sensor(opts.highlightSensor));
  if (opts.resistors) parts.push(resistors());
  if (opts.audio) parts.push(audioModule(opts.highlightAudio));
  if (opts.speaker) parts.push(speaker(opts.highlightSpeaker));
  if (opts.servo) parts.push(servo(opts.highlightServo));
  return parts;
};

function wrap(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">\n${content}\n</svg>\n`;
}

function write(name, content) {
  fs.writeFileSync(path.join(OUT, name), wrap(content));
}

write("board-map.svg", [
  title("LA BREADBOARD", "Guarda i buchi, le due linee di alimentazione e il canale centrale."),
  breadboard(),
  boardMapLabels(),
].join(""));

write("pico-pinout.svg", (() => {
  const parts = [];
  parts.push(title("RASPBERRY PI PICO", "Il pin 1 è in alto a sinistra, il pin 40 è in alto a destra. I pin gialli sono quelli usati."));

  const left = [
    "1 GP0", "2 GP1", "3 GND", "4 GP2", "5 GP3", "6 GP4", "7 GP5", "8 GND", "9 GP6", "10 GP7",
    "11 GP8", "12 GP9", "13 GND", "14 GP10", "15 GP11", "16 GP12", "17 GP13", "18 GND", "19 GP14", "20 GP15",
  ];
  const right = [
    "40 VBUS", "39 VSYS", "38 GND", "37 3V3_EN", "36 3V3", "35 ADC_VREF", "34 GP28", "33 GND", "32 GP27", "31 GP26",
    "30 RUN", "29 GP22", "28 GND", "27 GP21", "26 GP20", "25 GP19", "24 GP18", "23 GND", "22 GP17", "21 GP16",
  ];
  const used = new Set([1, 2, 3, 19, 20, 40, 38, 21]);

  function panel(x, heading, rows, startPinNumber, descending) {
    parts.push(rect(x, 140, 480, 520, 14, "#ffffff", "#cfd8dc", 2));
    parts.push(rect(x, 140, 480, 38, 12, C.pico, C.picoDark, 2));
    parts.push(text(x + 240, 166, heading, 17, "middle", C.white, "bold"));
    rows.forEach((row, i) => {
      const pin = descending ? startPinNumber - i : startPinNumber + i;
      const y = 190 + i * 23;
      const isUsed = used.has(pin);
      parts.push(rect(x + 12, y - 15, 456, 21, 4, isUsed ? "#fff8e1" : (i % 2 === 0 ? "#fafafa" : "#ffffff"), isUsed ? C.yellow : "#eeeeee", isUsed ? 2 : 1));
      parts.push(text(x + 30, y, String(pin), 14, "start", isUsed ? C.dark : C.muted, isUsed ? "bold" : "normal"));
      parts.push(text(x + 78, y, row.split(" ").slice(1).join(" "), 14, "start", isUsed ? C.dark : C.ink, isUsed ? "bold" : "normal"));
      if (isUsed) parts.push(circle(x + 448, y - 5, 5, C.yellow));
    });
  }

  panel(80, "LATO SINISTRO — USB IN ALTO", left, 1, false);
  panel(720, "LATO DESTRO — USB IN ALTO", right, 40, true);

  parts.push(rect(590, 300, 100, 130, 10, C.pico, C.picoDark, 2));
  parts.push(rect(600, 318, 80, 94, 6, C.picoLight));
  parts.push(rect(560, 345, 34, 40, 4, C.metal, "#78909c", 2));
  parts.push(text(640, 383, "USB", 12, "middle", C.white, "bold"));
  parts.push(text(640, 470, "PICO", 20, "middle", C.picoDark, "bold"));
  parts.push(text(640, 700, "In basso: 40 VBUS, 38 GND, 21 GP16.", 16, "middle", C.dark, "bold"));
  return parts.join("");
})());

write("step1-power.svg", [
  title("PASSO 1 — ALIMENTAZIONE", "Collega VBUS (pin 40) alla linea rossa e GND (pin 3) alla linea blu."),
  ...baseTop({ pico: true }),
  wire("M 130 400 C 130 335, 200 275, 300 205", C.red),
  wire("M 174 260 C 174 248, 285 238, 350 225", C.blue),
  // pin markers
  circle(130, 400, 7, C.red),
  circle(174, 260, 7, C.blue),
  circle(300, 205, 7, C.red),
  circle(350, 225, 7, C.blue),
  labelBox(10, 430, 160, 30, "VBUS pin 40", C.red, 15),
  leader(90, 430, 130, 400, C.muted),
  labelBox(10, 140, 150, 30, "GND pin 3", C.blue, 15),
  leader(85, 170, 174, 260, C.muted),
  labelBox(560, 116, 220, 30, "LINEA ROSSA = +5V", C.red, 15),
  leader(670, 146, 600, 205, C.muted),
  labelBox(810, 116, 210, 30, "LINEA BLU = GND", C.blue, 15),
  leader(915, 146, 900, 225, C.muted),
  legend([["5V", C.red], ["GND", C.blue]], 90, 700),
].join(""));

write("step2-sensor.svg", [
  title("PASSO 2 — SENSORE HC-SR04", "Aggiungi il sensore e le due resistenze che proteggono GP14."),
  ...baseTop({ pico: true, sensor: true, resistors: true, highlightSensor: false }),
  wire("M 130 400 C 130 335, 200 275, 300 205", C.red),
  wire("M 174 260 C 174 248, 285 238, 350 225", C.blue),
  wire("M 800 340 C 800 280, 775 235, 750 205", C.red),
  wire("M 920 340 C 920 280, 940 250, 950 225", C.blue),
  wire("M 840 340 C 780 320, 650 290, 548 260", C.yellow),
  wire("M 880 340 C 850 355, 810 370, 770 389", C.green),
  wire("M 690 408 C 660 370, 600 300, 526 260", C.green),
  wire("M 770 437 C 790 495, 810 545, 820 580", C.blue),
  circle(526, 260, 7, C.green),
  circle(548, 260, 7, C.yellow),
  circle(750, 205, 7, C.red),
  circle(950, 225, 7, C.blue),
  circle(820, 580, 7, C.blue),
  pinText(575, 252, "GP15", C.yellow),
  pinText(505, 252, "GP14", C.green),
  highlight(770, 182, 180, 200, C.orange),
  highlight(685, 365, 100, 90, C.orange),
  legend([["5V", C.red], ["GND", C.blue], ["TRIG", C.yellow], ["ECHO / GP14", C.green]], 90, 700),
].join(""));

write("step3-audio.svg", [
  title("PASSO 3 — MUSICA", "Collega il YX5300. RX e TX si incrociano: GP0 va a RX, TX va a GP1."),
  ...baseTop({ pico: true, sensor: true, resistors: true, audio: true, speaker: true }),
  wire("M 130 400 C 130 335, 200 275, 300 205", C.red),
  wire("M 174 260 C 174 248, 285 238, 350 225", C.blue),
  wire("M 800 340 C 800 280, 775 235, 750 205", C.red),
  wire("M 920 340 C 920 280, 940 250, 950 225", C.blue),
  wire("M 840 340 C 780 320, 650 290, 548 260", C.yellow),
  wire("M 880 340 C 850 355, 810 370, 770 389", C.green),
  wire("M 690 408 C 660 370, 600 300, 526 260", C.green),
  wire("M 770 437 C 790 495, 810 545, 820 580", C.blue),
  wire("M 1020 340 C 1020 280, 1055 235, 1080 205", C.red),
  wire("M 1060 340 C 1060 280, 1090 250, 1120 225", C.blue),
  wire("M 130 260 C 130 92, 900 92, 1100 340", C.purple),
  wire("M 1140 340 C 1140 118, 250 118, 152 260", C.teal),
  wire("M 1174 305 C 1205 286, 1235 245, 1266 177", C.dark, 10),
  circle(130, 260, 7, C.purple),
  circle(152, 260, 7, C.teal),
  circle(1100, 340, 7, C.purple),
  circle(1140, 340, 7, C.teal),
  circle(1080, 205, 7, C.red),
  circle(1120, 225, 7, C.blue),
  pinText(100, 250, "GP0", C.purple),
  pinText(100, 228, "GP1", C.teal),
  highlight(990, 182, 220, 200, C.orange),
  highlight(1208, 75, 145, 132, C.orange),
  legend([["5V", C.red], ["GND", C.blue], ["TRIG", C.yellow], ["ECHO", C.green], ["GP0 → RX", C.purple], ["TX → GP1", C.teal]], 90, 700),
].join(""));

write("step4-servo.svg", [
  title("PASSO 4 — SERVO", "Collega il servo: arancione a GP16, rosso al 5V, marrone a GND."),
  ...baseTop({ pico: true, sensor: true, resistors: true, audio: true, speaker: true, servo: true }),
  wire("M 130 400 C 130 335, 200 275, 300 205", C.red),
  wire("M 174 260 C 174 248, 285 238, 350 225", C.blue),
  wire("M 800 340 C 800 280, 775 235, 750 205", C.red),
  wire("M 920 340 C 920 280, 940 250, 950 225", C.blue),
  wire("M 840 340 C 780 320, 650 290, 548 260", C.yellow),
  wire("M 880 340 C 850 355, 810 370, 770 389", C.green),
  wire("M 690 408 C 660 370, 600 300, 526 260", C.green),
  wire("M 770 437 C 790 495, 810 545, 820 580", C.blue),
  wire("M 1020 340 C 1020 280, 1055 235, 1080 205", C.red),
  wire("M 1060 340 C 1060 280, 1090 250, 1120 225", C.blue),
  wire("M 130 260 C 130 92, 900 92, 1100 340", C.purple),
  wire("M 1140 340 C 1140 118, 250 118, 152 260", C.teal),
  wire("M 1174 305 C 1205 286, 1235 245, 1266 177", C.dark, 10),
  wire("M 900 450 C 800 450, 650 430, 548 400", C.orange),
  wire("M 930 450 C 930 500, 900 530, 880 560", C.red),
  wire("M 960 450 C 980 500, 990 540, 1000 580", C.brown),
  circle(548, 400, 7, C.orange),
  circle(880, 560, 7, C.red),
  circle(1000, 580, 7, C.brown),
  pinText(548, 432, "GP16", C.orange),
  circle(130, 260, 7, C.purple),
  circle(152, 260, 7, C.teal),
  circle(1100, 340, 7, C.purple),
  circle(1140, 340, 7, C.teal),
  circle(1080, 205, 7, C.red),
  circle(1120, 225, 7, C.blue),
  pinText(100, 250, "GP0", C.purple),
  pinText(100, 228, "GP1", C.teal),
  pinText(575, 252, "GP15", C.yellow),
  pinText(505, 252, "GP14", C.green),
  highlight(884, 412, 250, 130, C.orange),
  legend([["5V", C.red], ["GND", C.blue], ["TRIG", C.yellow], ["ECHO", C.green], ["GP0 → RX", C.purple], ["TX → GP1", C.teal], ["Servo", C.orange]], 90, 700),
].join(""));


write("flash.svg", (() => {
  const parts = [];
  parts.push(title("CARICA IL FIRMWARE", "Collega il Pico con un cavo USB dati, poi usa i due comandi."));

  parts.push(rect(100, 140, 420, 260, 16, "#263238", "#111111", 3));
  parts.push(rect(118, 158, 384, 224, 10, "#0f1115"));
  parts.push(rect(80, 400, 460, 28, 8, "#90a4ae", "#607d8b", 2));
  for (let i = 0; i < 18; i += 1) {
    parts.push(line(110 + i * 23, 408, 130 + i * 23, 420, "#cfd8dc", 2));
  }
  parts.push(text(310, 455, "COMPUTER", 15, "middle", C.muted, "bold"));

  parts.push(text(140, 210, "$ make flash", 20, "start", "#66bb6a", "bold"));
  parts.push(text(140, 248, "$ make logs", 20, "start", "#66bb6a", "bold"));
  parts.push(text(140, 308, "***** Oh Oh Oh !!!", 15, "start", C.yellow, "bold"));
  parts.push(text(140, 334, "[Singing Jingle Bells Rock]", 14, "start", C.white));
  parts.push(text(140, 360, "Santa Claus is waiting outside...", 12, "start", "#b0bec5"));

  parts.push(rect(880, 240, 300, 160, 16, C.picoDark));
  parts.push(rect(890, 250, 280, 140, 12, C.pico));
  parts.push(rect(920, 270, 220, 100, 8, C.picoLight));
  parts.push(rect(850, 292, 34, 56, 6, C.metal, "#78909c", 2));
  parts.push(rect(858, 300, 20, 40, 3, "#546e7a"));
  parts.push(rect(890, 240, 280, 12, 3, C.hole, C.holeStroke, 1));
  parts.push(rect(890, 388, 280, 12, 3, C.hole, C.holeStroke, 1));
  for (let i = 0; i < 12; i += 1) {
    const x = 900 + i * 22;
    parts.push(rect(x - 4, 242, 8, 8, 2, C.gold));
    parts.push(rect(x - 4, 390, 8, 8, 2, C.gold));
  }
  parts.push(rect(1000, 290, 70, 58, 6, "#212121"));
  parts.push(text(1030, 430, "Raspberry Pi Pico", 17, "middle", C.picoDark, "bold"));

  parts.push(`<path d="M 540 382 C 650 382, 700 340, 850 320" fill="none" stroke="#000000" stroke-opacity="0.2" stroke-width="14" stroke-linecap="round"/>`);
  parts.push(`<path d="M 540 382 C 650 382, 700 340, 850 320" fill="none" stroke="#37474f" stroke-width="10" stroke-linecap="round"/>`);
  parts.push(rect(532, 372, 22, 20, 3, C.metal, "#607d8b", 2));
  parts.push(rect(842, 312, 20, 18, 3, C.metal, "#607d8b", 2));
  parts.push(text(690, 300, "cavo USB dati", 15, "middle", C.dark, "bold"));

  parts.push(circle(690, 210, 24, C.green));
  parts.push(text(690, 218, "1", 22, "middle", C.white, "bold"));
  parts.push(text(690, 252, "COLLEGA", 14, "middle", C.green, "bold"));

  parts.push(circle(555, 195, 17, C.green));
  parts.push(text(555, 201, "2", 17, "middle", C.white, "bold"));
  parts.push(circle(555, 233, 17, C.green));
  parts.push(text(555, 239, "3", 17, "middle", C.white, "bold"));

  parts.push(labelBox(560, 500, 300, 36, "make flash copia il programma", C.green, 15));
  parts.push(labelBox(560, 550, 300, 36, "make logs apre i messaggi", C.blue, 15));
  parts.push(text(900, 600, "Il Pico si riavvia da solo.", 16, "middle", C.dark, "bold"));
  parts.push(text(900, 628, "Il servo va al centro e resta zitto.", 16, "middle", C.dark));
  parts.push(text(900, 656, "Avvicina la mano: parte la musica!", 16, "middle", C.dark, "bold"));
  return parts.join("");
})());


console.log(`SVG creati in ${OUT}`);
