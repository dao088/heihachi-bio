const filterButtons = document.querySelectorAll(".filter");
const events = document.querySelectorAll(".event");
const searchInput = document.querySelector("#event-search");
const resultsCount = document.querySelector("#results-count");
let activeFilter = "all";

function updateEvents() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  events.forEach((event) => {
    const matchesCharacter = activeFilter === "all" || event.dataset.characters.split(" ").includes(activeFilter);
    const matchesQuery = event.textContent.toLocaleLowerCase("es").includes(query);
    event.hidden = !(matchesCharacter && matchesQuery);
    if (!event.hidden) visibleCount += 1;
  });

  resultsCount.textContent = query ? `${visibleCount} ${visibleCount === 1 ? "resultado" : "resultados"}` : "";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updateEvents();
  });
});

searchInput.addEventListener("input", updateEvents);
