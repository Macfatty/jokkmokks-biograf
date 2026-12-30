const eventListContainer = document.getElementById("event-list");
const filterButtons = document.querySelectorAll(".filter-bar__tag");

let events = [];

async function fetchEvents() {
  try {
    const response = await fetch("../data/movies.json");
    if (!response.ok) {
      throw new Error("Kunde inte hämta evenemangsdata.");
    }
    const allMovies = await response.json();
    events = allMovies.filter((item) => item.category === "evenemang");
    renderEvents(events);
  } catch (error) {
    eventListContainer.innerHTML = "<p>Det gick inte att ladda evenemangen just nu.</p>";
    console.error(error);
  }
}

function renderEvents(eventList) {
  if (eventList.length === 0) {
    eventListContainer.innerHTML = "<p>Inga evenemang matchar valt filter.</p>";
    return;
  }

  eventListContainer.innerHTML = eventList
    .map((item) => {
      const nextShowtime =
        item.showtimes && item.showtimes.length > 0
          ? `${item.showtimes[0].date} kl. ${item.showtimes[0].time} (${item.showtimes[0].salon})`
          : "Kommande datum";

      const baseUrl = "https://placehold.co";
      const placeholderUrl = `${baseUrl}/400x600/1b2836/e5cd9a?text=${encodeURIComponent(item.title)}`;

      return `
        <article class="movie-card">
          <img
            class="movie-card__poster"
            src="${item.poster}"
            alt="Evenemangsaffisch för ${item.title}"
            onerror="this.onerror=null; this.src='${placeholderUrl}'"
          >
          <div class="movie-card__content">
            <div class="movie-card__badges">
              <span class="movie-card__badge">${item.subCategory}</span>
              <span class="movie-card__badge">${item.language}</span>
            </div>
            <h3 class="movie-card__title">${item.title}</h3>
            <p class="movie-card__meta">${item.length} min &bull; ${nextShowtime}</p>
            <p class="movie-card__description">${item.description}</p>
            <div class="movie-card__actions">
              <a href="evenemang-detaljer.html?id=${item.id}" class="btn btn-primary">Visa detaljer</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleFilterClick(e) {
  const clickedButton = e.currentTarget;
  const selectedFilter = clickedButton.dataset.filter;

  filterButtons.forEach((button) => {
    button.classList.remove("filter-bar__tag--active");
  });
  clickedButton.classList.add("filter-bar__tag--active");

  if (selectedFilter === "all") {
    renderEvents(events);
    return;
  }

  const filteredEvents = events.filter((item) => item.subCategory === selectedFilter);
  renderEvents(filteredEvents);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", handleFilterClick);
});

fetchEvents();
