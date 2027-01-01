const startsidaFilmerGrid = document.getElementById("startsida-filmer-grid");

async function loadStartsidaFilmer() {
  if (!startsidaFilmerGrid) return;

  try {
    const response = await fetch("data/movies.json");
    if (!response.ok) {
      throw new Error("Kunde inte hämta filmer");
    }

    const movies = await response.json();
    const currentMovies = movies
      .filter((movie) => movie.category === "film" && movie.status === "aktuell")
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);

    renderStartsidaFilmer(currentMovies);
  } catch (error) {
    startsidaFilmerGrid.innerHTML =
      "<p>Det gick tyvärr inte att ladda aktuella filmer just nu.</p>";
  }
}

function renderStartsidaFilmer(movies) {
  startsidaFilmerGrid.innerHTML = movies
    .map((movie) => {
      const posterPath = movie.poster.replace("../", "");

      return `
        <article class="movie-card">
          <a href="pages/filmer.html" class="startsida-filmer__card-link">
            <img
              src="${posterPath}"
              alt="Filmaffisch för ${movie.title}"
              class="movie-card__poster"
            />
            <div class="movie-card__content">
              <h3 class="movie-card__title">${movie.title}</h3>
              <p class="movie-card__meta">${movie.genre} &bull; ${movie.ageLimit}</p>
            </div>
          </a>
        </article>
      `;
    })
    .join("");
}

loadStartsidaFilmer();
