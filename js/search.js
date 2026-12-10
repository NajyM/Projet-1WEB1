import { chercherFilms } from "./api.js";
import { creerCarte } from "./card.js";

const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("recherche");
const resultats = document.getElementById("resultats");
const message = document.getElementById("message");
const bouton = document.getElementById("plus");

let page = 1;
let total = 0;
let timer;

// empeche le rechargement de la page quand on appuie sur entree
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
});

// recherche en temps reel (on attend un peu que l'utilisateur arrete de taper)
champ.addEventListener("input", function () {
  clearTimeout(timer);
  timer = setTimeout(function () {
    page = 1;
    resultats.innerHTML = "";
    rechercher();
  }, 400);
});

bouton.addEventListener("click", function () {
  page++;
  rechercher();
});

async function rechercher() {
  const titre = champ.value.trim();

  if (titre.length < 3) {
    message.textContent = "Tape au moins 3 lettres.";
    bouton.hidden = true;
    return;
  }

  const donnees = await chercherFilms(titre, page);

  if (donnees.Response === "False") {
    message.textContent = "Aucun film trouvé.";
    bouton.hidden = true;
    return;
  }

  total = parseInt(donnees.totalResults);
  message.textContent = total + " résultats trouvés";

  donnees.Search.forEach(function (film) {
    resultats.appendChild(creerCarte(film));
  });

  // 10 resultats par page avec omdb
  bouton.hidden = page * 10 >= total;
}
