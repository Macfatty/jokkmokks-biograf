const movieList = document.getElementById("movie-list");

async function fetchMovies() {
  try {
    const response = await fetch("../data/movies.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta filmdata.");
    }

    const movies = await response.json();
    renderTitles(movies);
  } catch (error) {
    movieList.innerHTML = "<li>Det gick inte att ladda filmerna just nu.</li>";
    console.error(error);
  }
}

function renderTitles(movies) {
  movieList.innerHTML = "";

  movies.forEach((movie) => {
    const listItem = document.createElement("li");
    listItem.textContent = movie.title;
    movieList.appendChild(listItem);
  });
}

fetchMovies();
