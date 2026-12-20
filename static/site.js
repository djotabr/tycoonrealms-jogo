for (const comparison of document.querySelectorAll(".compare-interactive")) {
  const slider = comparison.querySelector('input[type="range"]');
  function update() {
    comparison.style.setProperty("--position", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + "% da imagem antes");
  }
  slider.addEventListener("input", update);
  update();
  comparison.hidden = false;
}
