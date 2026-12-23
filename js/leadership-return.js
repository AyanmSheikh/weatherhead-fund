/* Coming back from a profile: keep the same dropdowns open and return to the same spot. */
(() => {
  const KEY = 'wf-leadership-return';
  const page = location.pathname.split('/').pop().replace('.html', '');
  const boards = [...document.querySelectorAll('.previous-board')];
  const term = board => board.querySelector('.previous-term').textContent.trim();

  document.addEventListener('click', event => {
    if (!event.target.closest('a[href^="profile.html"]')) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ page, open: boards.filter(b => b.open).map(term), y: window.scrollY }));
    } catch (e) { /* storage blocked: the page simply opens as normal */ }
  });

  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { /* as above */ }
  const navigation = performance.getEntriesByType('navigation')[0];
  const returning = /\/profile(\.html)?(\?|$)/.test(document.referrer) || (navigation && navigation.type === 'back_forward');
  if (!saved || saved.page !== page || !returning) return;
  boards.forEach(board => { if (saved.open.includes(term(board))) board.open = true; });
  const goBack = () => window.scrollTo({ top: saved.y, behavior: 'instant' });
  goBack();
  window.addEventListener('load', goBack, { once: true });
})();
