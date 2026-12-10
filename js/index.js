import { recupererFilm } from "./api.js";
import { creerCarte } from "./card.js";

// liste des films que je considere en tendance (id imdb)
const tendances = [
  "tt15398776", // Oppenheimer
  "tt1517268",  // Barbie
  "tt15239678", // Dune part two
  "tt9362722",  // Spider-Man Across the Spider-Verse
  "tt6791350",  // Guardians of the Galaxy 3
  "tt1745960",  // Top Gun Maverick
  "tt10366206", // John Wick 4
  "tt6718170",  // Super Mario Bros
  "tt1630029"   // Avatar 2
];

const conteneur = document.getElementById("films");
const bouton = document.getElementById("plus");
let position = 0;

// affiche 3 films de plus a chaque fois
async function afficherFilms() {
  for (let i = position; i < position + 3 && i < tendances.length; i++) {
    const film = await recupererFilm(tendances[i], "short");
    conteneur.appendChild(creerCarte(film));
  }
  position = position + 3;

  // on cache le bouton quand il n'y a plus de films
  if (position >= tendances.length) {
    bouton.hidden = true;
  }
}

bouton.addEventListener("click", afficherFilms);
afficherFilms();
