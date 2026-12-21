const movieListContainer = document.getElementById("kids-movie-list");
const filterButtons = document.querySelectorAll(".filter-bar__tag");

let kidsMovies = [];

// Hämtar filmer från JSON och filtrerar ut barnfilmer
async function fetchKidsMovies() {
  try {
    const response = await fetch("../data/movies.json");
    if (!response.ok) {
      throw new Error("Kunde inte hämta filmdata.");
    }
    const allMovies = await response.json();
    kidsMovies = allMovies.filter((movie) => movie.genre === "Barn");
    renderMovies(kidsMovies);
  } catch (error) {
    movieListContainer.innerHTML = "<p>Det gick inte att ladda barnfilmerna just nu.</p>";
    console.error(error);
  }
}

// Renderar filmkorten i DOM
function renderMovies(movies) {
  if (movies.length === 0) {
    movieListContainer.innerHTML = "<p>Inga barnfilmer matchar valt filter.</p>";
    return;
  }

  movieListContainer.innerHTML = movies
    .map((movie) => {
      const nextShowtime =
        movie.showtimes && movie.showtimes.length > 0
          ? `${movie.showtimes[0].date} kl. ${movie.showtimes[0].time} (${movie.showtimes[0].salon})`
          : "Kommande visning";

      return `
        <article class="movie-card">
          <img
            class="movie-card__poster"
            src="${movie.poster}"
            alt="Filmaffisch för ${movie.title}"
            onerror="this.onerror=null; this.src='https://placehold.co/400x600?text=${encodeURIComponent(movie.title)}'"
          >
          <div class="movie-card__content">
            <div class="movie-card__badges">
              <span class="movie-card__badge">${movie.ageLimit}</span>
              <span class="movie-card__badge">${movie.language}</span>
            </div>
            <h3 class="movie-card__title">${movie.title}</h3>
            <p class="movie-card__meta">${movie.length} min &bull; ${nextShowtime}</p>
            <p class="movie-card__description">${movie.description}</p>
            <div class="movie-card__actions">
              <a href="#" class="btn btn-primary">Läs mer &amp; boka</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Filtrerar barnfilmer utifrån vald filtertagg
function handleFilterClick(event) {
  const clickedButton = event.currentTarget;
  const selectedFilter = clickedButton.dataset.filter;

  filterButtons.forEach((button) => {
    button.classList.remove("filter-bar__tag--active");
  });
  clickedButton.classList.add("filter-bar__tag--active");

  if (selectedFilter === "all") {
    renderMovies(kidsMovies);
    return;
  }

  const filteredMovies = kidsMovies.filter(
    (movie) => movie.ageLimit === selectedFilter || movie.language === selectedFilter,
  );
  renderMovies(filteredMovies);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", handleFilterClick);
});

fetchKidsMovies();
