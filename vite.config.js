// config pour avoir plusieurs pages avec vite
export default {
  build: {
    rollupOptions: {
      input: {
        index: "index.html",
        search: "search.html",
        movie: "movie.html"
      }
    }
  }
};
