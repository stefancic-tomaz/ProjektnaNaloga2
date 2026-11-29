// Poti iz GIMPa. Vsak odsek ima dve kontrolni točki (cp1, cp2) in končno točko (x, y).
const poti = [
  { // Zunanji rob
    barva: "#ffc200",
    zacetek: [20.96, 125.16],
    krivulje: [
      [20.96, 125.16, 47.27, 111.38, 47.27, 111.38],
      [47.27, 111.38, 47.32, 94.19, 47.17, 94.19],
      [47.02, 94.19, 70.34, 81.26, 70.34, 81.26],
      [70.34, 81.26, 70.34, 62.65, 70.34, 62.65],
      [92.28, 46.53, 176.53, 24.32, 200.52, 23.19],
      [234.89, 25.02, 316.47, 49.86, 333.69, 62.71],
      [333.90, 62.71, 333.71, 81.10, 333.71, 81.10],
      [333.71, 81.10, 356.69, 93.80, 356.69, 93.80],
      [356.69, 93.80, 356.85, 111.39, 356.85, 111.39],
      [356.85, 111.39, 382.37, 125.14, 382.37, 125.14],
      [363.06, 274.92, 275.28, 335.25, 202.00, 371.65],
      [99.66, 326.09, 28.54, 231.57, 20.96, 125.16]
    ]
  },
  { // Notranjost ščita
    barva: "#0022af",
    zacetek: [44.44, 136.12],
    krivulje: [
      [44.44, 136.12, 67.34, 123.93, 67.34, 123.93],
      [67.34, 123.93, 67.27, 106.08, 67.27, 106.08],
      [67.27, 106.08, 91.53, 93.00, 91.53, 93.00],
      [91.53, 93.00, 91.81, 76.50, 91.81, 76.50],
      [113.62, 63.89, 152.95, 50.18, 201.10, 44.15],
      [232.66, 45.36, 285.25, 61.33, 312.33, 75.12],
      [312.33, 75.12, 312.61, 93.00, 312.61, 93.00],
      [312.61, 93.00, 336.22, 106.12, 336.22, 106.12],
      [336.22, 106.12, 336.37, 123.79, 336.37, 123.79],
      [336.37, 123.79, 360.48, 136.23, 360.48, 136.23],
      [348.26, 227.28, 287.77, 306.27, 201.84, 348.43],
      [115.70, 305.16, 53.65, 226.69, 44.44, 136.12]
    ]
  },
  { // Črka W
    barva: "#ffc200",
    zacetek: [70.96, 148.50],
    krivulje: [
      [71.10, 148.50, 89.32, 129.73, 89.32, 129.73],
      [94.03, 147.67, 112.86, 213.22, 132.47, 232.47],
      [132.47, 232.47, 140.69, 228.50, 140.69, 228.50],
      [127.33, 204.48, 114.52, 115.58, 116.03, 110.41],
      [116.03, 110.55, 139.45, 97.26, 139.45, 97.26],
      [139.39, 135.62, 155.66, 213.67, 167.17, 232.17],
      [167.17, 232.17, 167.40, 87.54, 167.40, 87.54],
      [167.40, 87.54, 190.14, 83.29, 190.14, 83.29],
      [190.14, 83.29, 190.69, 310.96, 190.69, 310.96],
      [188.07, 312.66, 149.45, 256.30, 149.73, 250.55],
      [149.73, 250.55, 129.59, 263.15, 129.59, 263.15],
      [101.41, 242.91, 72.63, 162.29, 70.96, 148.50]
    ]
  },
  { // Črka B
    barva: "#ffc200",
    zacetek: [213.20, 83.84],
    krivulje: [
      [250.14, 80.96, 308.67, 110.31, 311.81, 132.18],
      [311.81, 132.18, 312.03, 142.15, 312.03, 142.15],
      [311.07, 148.26, 305.67, 157.67, 302.45, 161.45],
      [307.60, 163.31, 317.27, 170.66, 317.89, 177.90],
      [317.89, 177.90, 317.89, 190.54, 317.89, 190.54],
      [312.88, 224.63, 255.32, 291.02, 212.60, 311.08],
      [212.80, 311.08, 213.20, 83.84, 213.20, 83.84]
    ]
  },
  { // Zgornja odprtina črke B
    barva: "#0022af",
    zacetek: [237.01, 110.66],
    krivulje: [
      [235.70, 108.20, 276.79, 115.68, 286.16, 133.26],
      [287.74, 133.21, 287.16, 141.38, 286.29, 141.41],
      [286.90, 150.18, 253.31, 167.72, 236.88, 175.25],
      [236.88, 175.25, 237.01, 110.66, 237.01, 110.66]
    ]
  },
  { // Spodnja odprtina črke B
    barva: "#0022af",
    zacetek: [236.88, 200.45],
    krivulje: [
      [236.88, 200.45, 282.21, 175.13, 282.21, 175.13],
      [324.94, 187.12, 237.62, 265.67, 237.13, 265.54],
      [237.13, 265.54, 236.88, 200.45, 236.88, 200.45]
    ]
  }
];

// Prvi izris: Canvas in Bézierjeve krivulje.
const platno = document.querySelector("#znak-canvas");
const risanje = platno.getContext("2d");
const gumbZaTocke = document.querySelector("#tocke");
const legenda = document.querySelector("#legenda");
// Platno ima v HTML-ju dvakrat toliko pik kot izvorna risba.
const merilo = 2;
let prikaziTocke = false;

function narisiZnak() {
  risanje.clearRect(0, 0, platno.width / merilo, platno.height / merilo);

  for (const pot of poti) {
    risanje.beginPath();
    const [zacetekX, zacetekY] = pot.zacetek;
    risanje.moveTo(zacetekX, zacetekY);

    for (const [cp1x, cp1y, cp2x, cp2y, x, y] of pot.krivulje) {
      risanje.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y);
    }

    risanje.closePath();
    risanje.fillStyle = pot.barva;
    risanje.fill();
  }

  if (prikaziTocke) {
    narisiKontrolneTocke();
  }
}

function narisiKontrolneTocke() {
  // Črka W je tretja pot. Konec prvega odseka je začetek drugega.
  const potCrkeW = poti[2];
  const [zacetekX, zacetekY] = potCrkeW.krivulje[0].slice(4);
  const [cp1x, cp1y, cp2x, cp2y, konecX, konecY] = potCrkeW.krivulje[1];

  // Modri pomožni črti povežeta konca odseka s kontrolnima točkama.
  risanje.beginPath();
  risanje.moveTo(zacetekX, zacetekY);
  risanje.lineTo(cp1x, cp1y);
  risanje.moveTo(konecX, konecY);
  risanje.lineTo(cp2x, cp2y);
  risanje.strokeStyle = "#77d5ff";
  risanje.lineWidth = 2;
  risanje.stroke();

  // Oznaka izbrane krivulje.
  risanje.beginPath();
  risanje.moveTo(zacetekX, zacetekY);
  risanje.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, konecX, konecY);
  risanje.strokeStyle = "#fff7ea";
  risanje.lineWidth = 3;
  risanje.stroke();

  risanje.fillStyle = "#77d5ff";
  risanje.fillRect(cp1x - 4, cp1y - 4, 8, 8);
  risanje.fillRect(cp2x - 4, cp2y - 4, 8, 8);

  risanje.fillStyle = "#fff7ea";
  for (const [x, y] of [[zacetekX, zacetekY], [konecX, konecY]]) {
    risanje.beginPath();
    risanje.arc(x, y, 4, 0, Math.PI * 2);
    risanje.fill();
  }
}

if (risanje) {
  risanje.scale(merilo, merilo);
  narisiZnak();

  gumbZaTocke.addEventListener("click", () => {
    prikaziTocke = !prikaziTocke;
    gumbZaTocke.setAttribute("aria-pressed", prikaziTocke);
    legenda.hidden = !prikaziTocke;
    narisiZnak();
  });

  gumbZaTocke.parentElement.hidden = false;
}

// Drugi izris: barvamo tri označene poti v HTML-jevi znački SVG.
const izbirnikBarve = document.querySelector("#svg-barva");
const potiZaBarvanje = document.querySelectorAll("#znak-svg .svg-accent");
const gumbZaBarvo = document.querySelector("#svg-ponastavi");

function pobarvajSvg() {
  for (const pot of potiZaBarvanje) {
    pot.setAttribute("fill", izbirnikBarve.value);
  }
}

izbirnikBarve.addEventListener("input", pobarvajSvg);
gumbZaBarvo.addEventListener("click", () => {
  izbirnikBarve.value = izbirnikBarve.defaultValue;
  pobarvajSvg();
});

izbirnikBarve.closest(".svg-controls").hidden = false;
