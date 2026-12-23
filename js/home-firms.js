/* Early internships: open the window of people for a firm. */
(() => {
  document.querySelectorAll('.firm-card').forEach(card => {
    const dialog = document.getElementById(card.dataset.firm);
    if (dialog) card.addEventListener('click', () => dialog.showModal());
  });
  document.querySelectorAll('.firm-dialog').forEach(dialog => {
    dialog.querySelector('.firm-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  });
})();
