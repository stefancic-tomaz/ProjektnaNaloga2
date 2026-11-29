// Če vtipkaš WERNER zunaj vnosnih polj, se preklopi kino način.
const obvestilo = document.querySelector("#studio-status");
const skrivnaBeseda = "werner";
let zadnjeCrke = "";
let casovnik;

document.addEventListener("keydown", (dogodek) => {
  // Bližnjice, ponavljanje tipk in tipkanje v obrazec preskočimo.
  if (dogodek.ctrlKey || dogodek.metaKey || dogodek.altKey || dogodek.repeat || dogodek.isComposing) {
    return;
  }

  const vnosnoPolje = dogodek.target.closest?.("input, select, textarea, [contenteditable], dialog");
  if (vnosnoPolje || dogodek.key.length !== 1) {
    return;
  }

  zadnjeCrke = (zadnjeCrke + dogodek.key.toLowerCase()).slice(-skrivnaBeseda.length);
  if (zadnjeCrke !== skrivnaBeseda) {
    return;
  }

  zadnjeCrke = "";
  const kinoNacinVklopljen = document.body.classList.toggle("cinema-mode");

  if (kinoNacinVklopljen) {
    obvestilo.textContent = "Kino način je vklopljen.";
  } else {
    obvestilo.textContent = "Kino način je izklopljen.";
  }

  obvestilo.classList.add("visible");
  clearTimeout(casovnik);
  casovnik = setTimeout(() => {
    obvestilo.classList.remove("visible");
  }, 2800);
});

// Na domači strani pet klikov na znak v nogi odpre skrit prizor.
const znakVNogi = document.querySelector("[data-secret-mark]");

if (znakVNogi) {
  const skritiPrizor = document.querySelector("#secret-dialog");
  let steviloKlikov = 0;

  znakVNogi.addEventListener("click", () => {
    steviloKlikov += 1;

    if (steviloKlikov === 5) {
      skritiPrizor.showModal();
      steviloKlikov = 0;
    }
  });
}
