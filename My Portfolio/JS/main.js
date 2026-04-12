const menuToggle = document.getElementById("menuToggle");
const menuDropdown = document.getElementById("menuDropdown");

menuToggle.addEventListener("click", function (event) {
  event.stopPropagation();
  const isOpen = menuDropdown.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("click", function (event) {
  if (
    !menuToggle.contains(event.target) &&
    menuDropdown.classList.contains("show")
  ) {
    menuDropdown.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
