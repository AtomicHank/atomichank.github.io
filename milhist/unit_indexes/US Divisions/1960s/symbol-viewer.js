// Leave the PNG links usable without JavaScript and in new tabs.
(() => {
  const viewer = document.querySelector(".symbol-viewer");
  if (!viewer?.showModal) return;

  const image = viewer.querySelector("img");
  const heading = viewer.querySelector("h2");
  document.addEventListener("click", event => {
    const link = event.target.closest(".unit-board a.unit");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    heading.textContent = link.getAttribute("aria-label");
    image.src = link.href;
    viewer.showModal();
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
})();
