let rootPath = "";
let pagesPath = "pages/";


if (window.location.pathname.includes("/pages/")) {
  rootPath = "../";
  pagesPath = "";
}


function renderHeader() {
  let header = document.querySelector("body > header");

  if (!header) {
    header = document.createElement("header");
    document.body.prepend(header);
  }

  header.className = "site-header";

  header.innerHTML = `
    <div class="site-header__inner">
      <a class="site-header__logo" href="${rootPath}index.html">
        <img
          class="site-header__logo-image"
          src="${rootPath}assets/logo.png"
          alt="Jokkmokks Biograf, till startsidan"
        />
      </a>
      <button
        class="site-header__toggle"
        type="button"
        aria-expanded="false"
        aria-controls="site-menu"
      >
        Meny
      </button>
      <nav class="site-header__nav" id="site-menu" aria-label="Huvudmeny">
        <ul class="site-header__list">
          <li><a class="site-header__link" href="${pagesPath}filmer.html">Filmer</a></li>
          <li><a class="site-header__link" href="${pagesPath}ballet.html">Live på bio</a></li>
          <li><a class="site-header__link" href="${pagesPath}barnbio.html">Barnbio</a></li>
          <li><a class="site-header__link" href="${pagesPath}evenemang.html">Evenemang</a></li>
          <li><a class="site-header__link" href="${pagesPath}biljetter.html">Biljetter</a></li>
          <li><a class="site-header__link" href="${pagesPath}om-oss.html">Om oss</a></li>
          <li><a class="site-header__link" href="#kontakt">Kontakt</a></li>
        </ul>
      </nav>
    </div>
  `;

  const toggleButton = document.querySelector(".site-header__toggle");
  const nav = document.querySelector(".site-header__nav");

  // Öppnar och stänger menyn på smala skärmar
  toggleButton.addEventListener("click", function () {
    nav.classList.toggle("site-header__nav--open");

    if (nav.classList.contains("site-header__nav--open")) {
      toggleButton.setAttribute("aria-expanded", "true");
    } else {
      toggleButton.setAttribute("aria-expanded", "false");
    }
  });
}

// Fyller sidfoten med länkar, kontaktuppgifter och öppettider
function renderFooter() {
  let footer = document.querySelector("body > footer");

  if (!footer) {
    footer = document.createElement("footer");
    document.body.append(footer);
  }

  footer.className = "site-footer";

  footer.innerHTML = `
    <div class="site-footer__inner">
      <img class="site-footer__logo" src="${rootPath}assets/logo.png" alt="Jokkmokks Biograf" />
      <div class="site-footer__columns">
        <div>
          <h2 class="site-footer__heading">Utforska</h2>
          <ul class="site-footer__list">
            <li><a class="site-footer__link" href="${pagesPath}filmer.html">Filmer</a></li>
            <li><a class="site-footer__link" href="${pagesPath}ballet.html">Live på bio</a></li>
            <li><a class="site-footer__link" href="${pagesPath}barnbio.html">Barnbio</a></li>
            <li><a class="site-footer__link" href="${pagesPath}evenemang.html">Evenemang</a></li>
            <li><a class="site-footer__link" href="${pagesPath}biljetter.html">Biljetter</a></li>
            <li><a class="site-footer__link" href="${pagesPath}om-oss.html">Om oss</a></li>
          </ul>
        </div>
        <div id="kontakt">
          <h2 class="site-footer__heading">Kontakt</h2>
          <address class="site-footer__address">
            <a class="site-footer__link" href="tel:+4697110000">0971-100 00</a><br />
            <a class="site-footer__link" href="mailto:info@jokkmokksbiograf.se">
              info@jokkmokksbiograf.se
            </a>
            <br />
            Storgatan 12, Jokkmokk
          </address>
        </div>
        <div>
          <h2 class="site-footer__heading">Öppettider</h2>
          <ul class="site-footer__list">
            <li class="site-footer__hours-row"><span>Måndag–onsdag</span><span>15:30–22:00</span></li>
            <li class="site-footer__hours-row"><span>Torsdag</span><span>10:30–20:00</span></li>
            <li class="site-footer__hours-row"><span>Fredag</span><span>16:00–23:00</span></li>
            <li class="site-footer__hours-row"><span>Lördag</span><span>10:30–23:00</span></li>
            <li class="site-footer__hours-row"><span>Söndag</span><span>12:00–20:00</span></li>
          </ul>
        </div>
      </div>
      <ul class="site-footer__social" aria-label="Sociala medier">
        <li>
          <a class="site-footer__social-link" href="#" aria-label="Facebook">
            <img class="site-footer__social-icon" src="${rootPath}assets/icon-facebook.svg" alt="" />
          </a>
        </li>
        <li>
          <a class="site-footer__social-link" href="#" aria-label="Instagram">
            <img class="site-footer__social-icon" src="${rootPath}assets/icon-instagram.svg" alt="" />
          </a>
        </li>
      </ul>
    </div>
    <p class="site-footer__copyright">&copy; 2026 Jokkmokks Biograf</p>
  `;
}

renderHeader();
renderFooter();