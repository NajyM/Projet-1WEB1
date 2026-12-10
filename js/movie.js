import { recupererFilm } from "./api.js";

const zone = document.getElementById("film");

// on recupere l'id dans l'url (movie.html?id=...)
const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");

// transforme la date en format francais jj/mm/aaaa
function formaterDate(date) {
  if (!date || date === "N/A") {
    return "Non disponible";
  }
  return new Date(date).toLocaleDateString("fr-FR");
}

async function afficherFilm() {
  if (!id) {
    zone.innerHTML = "<p>Aucun film choisi.</p>";
    return;
  }

  const film = await recupererFilm(id, "full");

  if (film.Response === "False") {
    zone.innerHTML = "<p>Film introuvable.</p>";
    return;
  }

  document.title = film.Title + " - Cinéma du village";

  let notes = "";
  film.Ratings.forEach(function (note) {
    notes += "<li>" + note.Source + " : " + note.Value + "</li>";
  });

  zone.innerHTML =
    "<h2>" + film.Title + "</h2>" +
    '<div class="details">' +
      '<img src="' + film.Poster + '" alt="Affiche de ' + film.Title + '">' +
      "<div>" +
        "<p><strong>Genre :</strong> " + film.Genre + "</p>" +
        "<p><strong>Acteurs :</strong> " + film.Actors + "</p>" +
        "<p><strong>Sortie DVD :</strong> " + formaterDate(film.DVD) + "</p>" +
        "<h3>Résumé</h3>" +
        "<p>" + film.Plot + "</p>" +
        "<h3>Notes</h3>" +
        "<ul>" + notes + "</ul>" +
      "</div>" +
    "</div>";
}

afficherFilm();
