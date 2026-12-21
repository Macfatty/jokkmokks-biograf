const pricesGrid = document.querySelector(".prices__grid");

async function loadPrices() {
  try {
    const response = await fetch("../data/prices.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta prisinformationen.");
    }

    const data = await response.json();

    data.tickets.forEach((ticket) => {
      const card = createPriceCard(ticket);
      pricesGrid.appendChild(card);
    });

    data.offers.forEach((offer) => {
      const card = createPriceCard(offer);
      card.classList.add("prices__card--offer");
      pricesGrid.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    pricesGrid.textContent = "Kunde inte ladda priserna. Försök igen senare.";
  }
}

function createPriceCard(item) {
  const card = document.createElement("article");
  card.className = "prices__card";

  const title = document.createElement("h2");
  title.className = "prices__card-title";
  title.textContent = item.name;

  const price = document.createElement("p");
  price.className = "prices__amount";
  price.textContent = item.price + " kr";

  const description = document.createElement("p");
  description.className = "prices__description";
  description.textContent = item.description;

  card.append(title, price, description);

  if (item.conditions) {
    const conditions = document.createElement("p");
    conditions.className = "prices__conditions";
    conditions.textContent = item.conditions;
    card.appendChild(conditions);
  }

  return card;
}

loadPrices();
