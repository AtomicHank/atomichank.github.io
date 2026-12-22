const companyViewer = document.getElementById("company-viewer");
if (companyViewer.showModal) {
  const diagram = new Image();

  for (const card of document.querySelectorAll(".company-card")) {
    card.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      companyViewer.setAttribute("aria-label", card.getAttribute("aria-label"));
      diagram.alt = card.dataset.description || card.getAttribute("aria-label");
      diagram.src = card.href;
      companyViewer.append(diagram);
      companyViewer.showModal();
    });
  }

  companyViewer.addEventListener("click", event => {
    if (event.target === companyViewer) companyViewer.close();
  });
}
