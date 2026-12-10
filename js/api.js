// fichier pour parler avec l'api OMDb
const API_KEY = "6255ab87";
const URL = "https://www.omdbapi.com/?apikey=" + API_KEY;

// cherche des films par titre
export async function chercherFilms(titre, page) {
  const reponse = await fetch(URL + "&s=" + encodeURIComponent(titre) + "&page=" + page);
  return await reponse.json();
}

// recupere un film avec son id imdb
export async function recupererFilm(id, resume) {
  const reponse = await fetch(URL + "&i=" + id + "&plot=" + resume);
  return await reponse.json();
}
