const pisteetTeksti = document.querySelector("#pisteet");
const perClickTeksti = document.querySelector("#per-click");
const upgradeHintaTeksti = document.querySelector("#upgrade-hinta");
const clickNappi = document.querySelector("#click-nappi");
const upgradeNappi = document.querySelector("#upgrade-nappi");
const resetNappi = document.querySelector("#reset-nappi");

let pisteet = Number(localStorage.getItem("clicker-pisteet")) || 0;
let perClick = Number(localStorage.getItem("clicker-per-click")) || 1;
let upgradeHinta = Number(localStorage.getItem("clicker-upgrade-hinta")) || 10;

function paivitaNakyma() {
    pisteetTeksti.textContent = pisteet;
    perClickTeksti.textContent = perClick;
    upgradeHintaTeksti.textContent = upgradeHinta;
    upgradeNappi.disabled = pisteet < upgradeHinta;

    localStorage.setItem("clicker-pisteet", String(pisteet));
    localStorage.setItem("clicker-per-click", String(perClick));
    localStorage.setItem("clicker-upgrade-hinta", String(upgradeHinta));
}

clickNappi.addEventListener("click", () => {
    pisteet += perClick;
    paivitaNakyma();
});

upgradeNappi.addEventListener("click", () => {
    if (pisteet < upgradeHinta) {
        return;
    }

    pisteet -= upgradeHinta;
    perClick += 1;
    upgradeHinta = Math.ceil(upgradeHinta * 1.8);
    paivitaNakyma();
});
resetNappi.addEventListener("click", () => {
    pisteet = 0;
    perClick = 1;
    upgradeHinta = 10;
    paivitaNakyma();
});

paivitaNakyma();