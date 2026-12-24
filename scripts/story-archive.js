const filterButtons = document.querySelectorAll(".filter");
const events = document.querySelectorAll(".event");
const searchInput = document.querySelector("#event-search");
const resultsCount = document.querySelector("#results-count");
const savedEvents = new Set(JSON.parse(localStorage.getItem("mishima-saved-events") || "[]"));
let activeFilter = "all";

document.querySelectorAll(".save-event").forEach((button, index) => {
  const event = events[index];
  const eventId = `event-${index + 1}`;
  const isSaved = savedEvents.has(eventId);
  button.dataset.eventId = eventId;
  button.setAttribute("aria-pressed", String(isSaved));
  button.classList.toggle("is-saved", isSaved);
  button.querySelector("span").textContent = isSaved ? "Guardado" : "Guardar";
  button.textContent = `${isSaved ? "★" : "☆"} `;
  const label = document.createElement("span");
  label.textContent = isSaved ? "Guardado" : "Guardar";
  button.append(label);
  event.dataset.saved = String(isSaved);

  button.addEventListener("click", () => {
    const save = !savedEvents.has(eventId);
    if (save) savedEvents.add(eventId);
    else savedEvents.delete(eventId);
    event.dataset.saved = String(save);
    button.setAttribute("aria-pressed", String(save));
    button.classList.toggle("is-saved", save);
    button.firstChild.textContent = save ? "★ " : "☆ ";
    label.textContent = save ? "Guardado" : "Guardar";
    localStorage.setItem("mishima-saved-events", JSON.stringify([...savedEvents]));
    updateEvents();
  });
});

function updateEvents() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  events.forEach((event) => {
    const matchesCharacter = activeFilter === "all" ||
      (activeFilter === "saved" ? savedEvents.has(event.querySelector(".save-event").dataset.eventId) : event.dataset.characters.split(" ").includes(activeFilter));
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

const readingProgress = document.querySelector(".reading-progress");
const progressFill = readingProgress.querySelector("span");
let progressFrame = 0;

function updateReadingProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.round((window.scrollY / scrollableHeight) * 100) : 0;
  progressFill.style.transform = `scaleX(${progress / 100})`;
  readingProgress.setAttribute("aria-valuenow", String(progress));
  progressFrame = 0;
}

window.addEventListener("scroll", () => {
  if (!progressFrame) progressFrame = window.requestAnimationFrame(updateReadingProgress);
}, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();
