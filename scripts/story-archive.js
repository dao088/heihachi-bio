const filterButtons = document.querySelectorAll(".filter");
const events = document.querySelectorAll(".event");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    events.forEach((event) => {
      const visible = filter === "all" || event.dataset.characters.split(" ").includes(filter);
      event.hidden = !visible;
    });
  });
});
