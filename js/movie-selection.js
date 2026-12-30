const movieList = document.getElementById("booking-movie-list");

async function loadMovies() {
  try {
    const response = await fetch("../data/movies.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta filmerna.");
    }

    const movies = await response.json();
    const availableMovies = movies.filter((movie) => {
      return (
        movie.status === "aktuell" &&
        movie.showtimes?.some((show) => {
          const showtime = new Date(`${show.date}T${show.time}`);
          return showtime > new Date();
        })
      );
    });

    if (availableMovies.length === 0) {
      movieList.textContent = "Det finns inga filmer att boka just nu.";
    }

    availableMovies.forEach((movie) => {
      const card = document.createElement("article");
      card.className = "movie-card";

      const image = document.createElement("img");
      image.className = "movie-card__poster";
      image.src = movie.poster;
      image.alt = movie.title;

      const content = document.createElement("div");
      content.className = "movie-card__content";

      const title = document.createElement("h2");
      title.className = "movie-card__title";
      title.textContent = movie.title;

      content.appendChild(title);
      const button = document.createElement("button");
      button.className = "btn btn-primary";
      button.textContent = "Välj film";

      button.addEventListener("click", () => {
        const buttons = movieList.querySelectorAll("button");

        buttons.forEach((btn) => {
          btn.textContent = "Välj film";
        });

        button.textContent = "Vald ✓";
        const selectedMovie = document.getElementById("selected-movie");
        selectedMovie.textContent = "Vald film: " + movie.title;

        document.getElementById("continue-button").disabled = false;
        const showtimeSection = document.getElementById("showtime-selection");
        const showtimeSelect = document.getElementById("showtime");

        showtimeSection.hidden = true;
        showtimeSelect.value = "";
        showtimeSelect.dispatchEvent(new Event("change"));
        document.getElementById("continue-button").onclick = () => {
          showtimeSection.hidden = false;

          document.getElementById("showtime-movie").textContent = movie.title;

          showtimeSelect.options.length = 1;
          showtimeSelect.value = "";
          showtimeSelect.dispatchEvent(new Event("change"));
          movie.showtimes.forEach((show) => {
            const showtime = new Date(`${show.date}T${show.time}`);

            if (showtime > new Date()) {
              const option = document.createElement("option");

              option.value = `${show.date}-${show.time}-${show.salon}`;
              option.dataset.movieId = movie.id;
              option.dataset.date = show.date;
              option.dataset.time = show.time;
              option.dataset.salon = show.salon;
              option.textContent = `${show.date} kl. ${show.time} - ${show.salon}`;

              showtimeSelect.appendChild(option);
            }
          });

          showtimeSelect.focus();
        };
      });

      content.appendChild(button);
      card.appendChild(image);
      card.appendChild(content);
      movieList.appendChild(card);
    });
  } catch (error) {
    movieList.textContent = "Det gick inte att ladda filmerna.";
    console.error(error);
  }
}

loadMovies();
