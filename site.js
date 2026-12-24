const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menu && navigation) {
  const mobile = window.matchMedia("(max-width: 860px)");
  const setMenu = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    navigation.dataset.expanded = String(open);
  };

  menu.hidden = false;
  setMenu(false);
  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });
  mobile.addEventListener("change", () => setMenu(false));
  navigation.addEventListener("keydown", (event) => {
    if (mobile.matches && event.key === "Escape") {
      setMenu(false);
      menu.focus();
    }
  });
}

const filter = document.querySelector("#facility-filter");

if (filter) {
  const controls = filter.closest(".catalog-search");
  const results = document.querySelector("#facility-count");
  const emptyMessage = document.querySelector("#facility-empty");
  const facilityCards = [...document.querySelectorAll("[data-facility-type]")];

  controls.hidden = false;
  filter.addEventListener("input", () => {
    const terms = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;

    for (const card of facilityCards) {
      const searchable = (card.textContent + " " + card.dataset.facilityType).toLowerCase();
      const matches = terms.every((term) => searchable.includes(term));
      card.hidden = !matches;
      if (matches) visible++;
    }

    results.textContent = visible === 1 ? "1 facility type" : visible + " facility types";
    emptyMessage.hidden = visible > 0;
  });
}

// Keep navigation and content readable when the City's image host is unavailable.
for (const image of document.querySelectorAll(".brand img, figure img, .thumb img")) {
  const useTextLayout = () => {
    const holder = image.parentElement;
    if (holder.matches(".brand")) {
      holder.textContent = image.alt;
      holder.classList.add("brand-text");
    } else {
      holder.hidden = true;
      holder.parentElement.classList.add("without-photo");
    }
  };
  if (image.complete) {
    if (!image.naturalWidth) useTextLayout();
  } else {
    image.addEventListener("error", useTextLayout, { once: true });
  }
}
