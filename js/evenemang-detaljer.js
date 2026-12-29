const detailContainer = document.getElementById("event-detail-content");

async function fetchEventDetail() {
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get("id");

  if (!eventId) {
    detailContainer.innerHTML = "<p>Inget evenemang har valts.</p>";
    return;
  }

  try {
    const [moviesResponse, pricesResponse] = await Promise.all([
      fetch("../data/movies.json"),
      fetch("../data/prices.json"),
    ]);

    if (!moviesResponse.ok || !pricesResponse.ok) {
      throw new Error("Kunde inte hämta data.");
    }

    const allMovies = await moviesResponse.json();
    const pricesData = await pricesResponse.json();

    const selectedEvent = allMovies.find(
      (item) => item.category === "evenemang" && String(item.id) === String(eventId),
    );

    if (!selectedEvent) {
      detailContainer.innerHTML = "<p>Evenemanget kunde inte hittas.</p>";
      return;
    }

    const adultTicket = pricesData.tickets.find((ticket) => ticket.id === "adult");
    const standardPrice = adultTicket ? adultTicket.price : 150;

    renderEventDetail(selectedEvent, standardPrice);
  } catch (error) {
    detailContainer.innerHTML = "<p>Det gick inte att ladda evenemangsdetaljerna just nu.</p>";
    console.error(error);
  }
}

function renderEventDetail(item, standardPrice) {
  const showtimeText =
    item.showtimes && item.showtimes.length > 0
      ? `${item.showtimes[0].date} &bull; kl. ${item.showtimes[0].time} &bull; ${item.showtimes[0].salon}`
      : "Kommande datum";

  const subtitleText =
    item.language && item.language !== "Svenskt tal" ? " &bull; Svensk text" : "";

  const baseUrl = "https://placehold.co";
  const bannerPlaceholder = `${baseUrl}/400x600/1b2836/e5cd9a?text=${encodeURIComponent(item.title)}`;

  const ageLimitBadge = item.ageLimit
    ? `<span class="movie-card__badge">${item.ageLimit}</span>`
    : "";

  const programMarkup =
    item.program && item.program.length > 0
      ? `<ul class="event-detail__program-list">${item.program
          .map((point) => `<li>${point}</li>`)
          .join("")}</ul>`
      : `<p class="event-detail__price-note">${item.description}</p>`;

  const hasSpecialPrice = typeof item.price === "number";
  const displayPrice = hasSpecialPrice ? item.price : standardPrice;
  const priceNote = item.priceNote
    ? item.priceNote
    : hasSpecialPrice
      ? `Specialpris för ${item.subCategory.toLowerCase()}.`
      : "Ordinarie vuxenpris. Rabatterat pris för barn, student och pensionär.";

  detailContainer.innerHTML = `
    <div class="event-detail__hero">
      <img
        class="event-detail__banner"
        src="${item.banner || item.poster}"
        alt="Evenemangsaffisch för ${item.title}"
        onerror="this.onerror=null; this.src='${bannerPlaceholder}'"
      >

      <header class="event-detail__header">
        <div class="event-detail__badges">
          <span class="movie-card__badge">${item.subCategory}</span>
          <span class="movie-card__badge">${item.language}</span>
          ${ageLimitBadge}
        </div>
        <h1 class="event-detail__title">${item.title}</h1>
        <p class="event-detail__meta">${showtimeText} &bull; ${item.length} min${subtitleText}</p>
        <p class="event-detail__description">${item.description}</p>
      </header>
    </div>

    <div class="event-detail__grid">
      <section class="event-detail__box" aria-labelledby="program-heading">
        <h2 id="program-heading" class="event-detail__box-title">Programpunkter</h2>
        ${programMarkup}
      </section>

      <aside class="event-detail__box" aria-labelledby="price-heading">
        <h2 id="price-heading" class="event-detail__box-title">Pris</h2>
        <p class="event-detail__price">${displayPrice} kr</p>
        <p class="event-detail__price-note">${priceNote}</p>
      </aside>
    </div>
  `;
}

fetchEventDetail();
