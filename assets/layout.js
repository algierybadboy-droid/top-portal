document.addEventListener("DOMContentLoaded", () => {
  const isSubfolder = location.pathname.split("/").filter(Boolean).length > (location.hostname.includes("github.io") ? 1 : 0);
  const root = isSubfolder ? "../" : "./";

  const BANNER_LINK = "https://vk.me/znakomstva_rjadom";
  const BANNER_IMAGE = "";

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="container header-inner">
        <a href="${root}index.html" class="logo">TOP-PORTAL</a>
        <nav>
          <a href="${root}index.html" data-filter="all">Все</a>
          <a href="${root}index.html#social" data-filter="social">Соцсети</a>
          <a href="${root}index.html#text" data-filter="text">Текст</a>
          <a href="${root}index.html#calc" data-filter="calc">Калькуляторы</a>
          <a href="${root}index.html#generators" data-filter="generators">Генераторы</a>
        </nav>
      </div>
    `;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <p>© ${new Date().getFullYear()} TOP-PORTAL — Бесплатные онлайн-инструменты и калькуляторы</p>
      </div>
    `;
  }

  const promoSlot = document.getElementById("promo-slot");
  if (promoSlot) {
    const bannerContent = BANNER_IMAGE
      ? `<img src="${root}assets/${BANNER_IMAGE}" alt="Знакомства рядом">`
      : `<span class="promo-badge">Чат в ВК</span>
         <div class="promo-title">Знакомства рядом с тобой</div>
         <div style="font-size:13px;opacity:0.9;">Общение и анкеты в твоем городе</div>
         <span class="promo-btn">Открыть чат →</span>`;

    promoSlot.innerHTML = `
      <div class="promo-wrap">
        <a href="${BANNER_LINK}" target="_blank" rel="noopener noreferrer" class="promo-banner">
          ${bannerContent}
        </a>
      </div>
    `;
  }
});
