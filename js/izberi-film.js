const obrazec = document.querySelector("#izbira-filma");
const poljeZanr = document.querySelector("#zanr");
const poljeMinute = document.querySelector("#minute");
const vsiFilmi = Array.from(document.querySelectorAll(".picker-list > li"));
const naslovRezultata = document.querySelector("#izid-naslov");
const sporociloBrezFilma = document.querySelector("#brez-filma");
let zadnjiPredlog = null;

function prikaziVseFilme() {
  zadnjiPredlog = null;
  naslovRezultata.textContent = "Filmi v izboru";
  sporociloBrezFilma.hidden = true;

  for (const film of vsiFilmi) {
    film.hidden = false;
  }
}

obrazec.addEventListener("submit", (dogodek) => {
  dogodek.preventDefault();

  const izbraniZanr = poljeZanr.value;
  const casNaVoljo = poljeMinute.valueAsNumber;

  // Žanri in minute posameznega filma so zapisani v HTML-ju.
  let moznosti = vsiFilmi.filter((film) => {
    const zanriFilma = film.dataset.zanri.split(" ");
    const trajanjeFilma = Number(film.dataset.minute);
    const zanrUstreza = izbraniZanr === "" || zanriFilma.includes(izbraniZanr);
    const trajanjeUstreza = poljeMinute.value === "" || trajanjeFilma <= casNaVoljo;

    return zanrUstreza && trajanjeUstreza;
  });

  // Če je možnih več filmov, se isti film ne prikaže dvakrat zapored.
  if (moznosti.length > 1) {
    moznosti = moznosti.filter((film) => film !== zadnjiPredlog);
  }

  let predlog = null;
  if (moznosti.length > 0) {
    const nakljucnoMesto = Math.floor(Math.random() * moznosti.length);
    predlog = moznosti[nakljucnoMesto];
  }

  zadnjiPredlog = predlog;
  naslovRezultata.textContent = "Predlog";
  sporociloBrezFilma.hidden = predlog !== null;

  for (const film of vsiFilmi) {
    film.hidden = film !== predlog;
  }
});

obrazec.addEventListener("input", prikaziVseFilme);
obrazec.addEventListener("reset", prikaziVseFilme);
obrazec.hidden = false;
