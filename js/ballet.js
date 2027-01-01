const balletListContainer = document.getElementById("current-ballet-list");
const upcomingBalletListContainer = document.getElementById("upcoming-ballet-list");

async function fetchBalletMovies() {
  try {
    const response = await fetch("../data/movies.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta balettföreställningar.");
    }

    const allMovies = await response.json();
    const balletMovies = [];
    const upcomingBalletMovies = [];

    for (const movie of allMovies) {
      if (movie.category === "live" && movie.subCategory === "Balett") {
        if (movie.status === "aktuell") {
          balletMovies.push(movie);
        } else if (movie.status === "kommande") {
          upcomingBalletMovies.push(movie);
        }
      }
    }
    upcomingBalletMovies.sort(function (a, b) {
      return new Date(a.premiere) - new Date(b.premiere);
    });

    renderBalletMovies(balletMovies, balletListContainer);
    renderBalletMovies(upcomingBalletMovies, upcomingBalletListContainer);
  } catch (error) {
    balletListContainer.textContent = "Det gick inte att ladda balettföreställningarna.";
    upcomingBalletListContainer.textContent = "Det gick inte att ladda kommande föreställningar.";
    console.error(error);
  }
}

function renderBalletMovies(movies, container) {
  container.textContent = "";

  if (movies.length === 0) {
    container.textContent = "Inga balettföreställningar att visa.";
    return;
  }

  for (const movie of movies) {
    const card = document.createElement("article");
    card.className = "movie-card";

    const poster = document.createElement("img");
    poster.className = "movie-card__poster";
    poster.src = movie.poster || "../assets/placeholder.svg";
    poster.alt = "Affisch för " + movie.title;

    const content = document.createElement("div");
    content.className = "movie-card__content";

    const title = document.createElement("h3");
    title.className = "movie-card__title";
    title.textContent = movie.title;

    const showtime = document.createElement("p");
    showtime.className = "movie-card__meta";

    if (movie.showtimes.length > 0) {
      showtime.textContent = movie.showtimes[0].date + " kl. " + movie.showtimes[0].time;
    } else {
      showtime.textContent = "Visningsdatum kommer snart.";
    }

    content.appendChild(title);
    content.appendChild(showtime);
    card.appendChild(poster);
    card.appendChild(content);
    container.appendChild(card);
  }
}

fetchBalletMovies();
