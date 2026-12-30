const seatSection = document.getElementById("seat-selection");
const seatGrid = document.getElementById("seat-grid");
const selectedSalon = document.getElementById("selected-salon");
const selectedSeats = document.getElementById("selected-seats");

let seatsData;
let chosenSeats = [];

async function loadSeats() {
  try {
    const response = await fetch("../data/seats.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta sittplatser.");
    }

    seatsData = await response.json();
  } catch (error) {
    seatSection.hidden = false;
    seatGrid.textContent = "Det gick inte att ladda sittplatser.";
    console.error(error);
  }
}

const showtimeSelect = document.getElementById("showtime");

loadSeats().then(() => {
  if (!seatsData) {
    return;
  }

  showtimeSelect.addEventListener("change", () => {
    const option = showtimeSelect.selectedOptions[0];

    if (!option.value) {
      seatSection.hidden = true;
      chosenSeats = [];
      return;
    }

    const salon = seatsData.salons.find((salon) => salon.name === option.dataset.salon);

    if (!salon) {
      seatSection.hidden = false;
      seatGrid.textContent = "Salongen kunde inte hittas.";
      return;
    }

    const booking = seatsData.occupiedSeats.find(
      (booking) =>
        booking.movieId === Number(option.dataset.movieId) &&
        booking.date === option.dataset.date &&
        booking.time === option.dataset.time &&
        booking.salon === option.dataset.salon,
    );

    const occupiedSeats = booking ? booking.seats : [];

    renderSeats(salon, occupiedSeats);
  });

  if (showtimeSelect.value) {
    showtimeSelect.dispatchEvent(new Event("change"));
  }
});
function renderSeats(salon, occupiedSeats) {
  seatGrid.textContent = "";
  chosenSeats = [];

  selectedSalon.textContent = salon.name;
  selectedSeats.textContent = "Inga sittplatser valda";

  seatGrid.style.gridTemplateColumns = `repeat(${salon.seatsPerRow}, 1fr)`;

  for (let row = 0; row < salon.rows; row++) {
    const rowLetter = String.fromCharCode(65 + row);

    for (let number = 1; number <= salon.seatsPerRow; number++) {
      const seatId = rowLetter + number;

      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = "seat-selection__seat";
      seat.textContent = seatId;

      if (occupiedSeats.includes(seatId)) {
        seat.disabled = true;
        seat.classList.add("seat-selection__seat--occupied");
        seat.textContent = seatId + " ×";
        seat.setAttribute("aria-label", seatId + " upptagen");
      } else {
        seat.setAttribute("aria-pressed", "false");

        seat.addEventListener("click", () => {
          if (chosenSeats.includes(seatId)) {
            chosenSeats = chosenSeats.filter((id) => id !== seatId);

            seat.classList.remove("seat-selection__seat--selected");
            seat.setAttribute("aria-pressed", "false");
            seat.textContent = seatId;
          } else {
            chosenSeats.push(seatId);

            seat.classList.add("seat-selection__seat--selected");
            seat.setAttribute("aria-pressed", "true");
            seat.textContent = seatId + " ✓";
          }

          if (chosenSeats.length > 0) {
            selectedSeats.textContent = "Valda sittplatser: " + chosenSeats.join(", ");
          } else {
            selectedSeats.textContent = "Inga sittplatser valda";
          }
        });
      }

      seatGrid.appendChild(seat);
    }
  }

  seatSection.hidden = false;
}
