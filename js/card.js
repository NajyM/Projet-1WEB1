// cree la carte d'un film (utilisee sur l'accueil et la recherche)
export function creerCarte(film) {
  const carte = document.createElement("article");
  carte.className = "carte";

  let image = film.Poster;
  if (image === "N/A") {
    image = "https://via.placeholder.com/300x445?text=Pas+d'affiche";
  }

  let html = '<img src="' + image + '" alt="Affiche de ' + film.Title + '">';
  html += "<h3>" + film.Title + " (" + film.Year + ")</h3>";
  if (film.Plot) {
    html += "<p>" + film.Plot + "</p>";
  }
  html += '<a href="movie.html?id=' + film.imdbID + '">En savoir plus sur ' + film.Title + "</a>";

  carte.innerHTML = html;
  return carte;
}
