(() => {
  const nav = document.querySelector('.navbar');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!nav || !toggle || !menu) return;
  let scheduled = false;
  const update = () => {
    nav.classList.toggle('scrolled', window.scrollY > 12);
    scheduled = false;
  };
  const onScroll = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  };
  const sync = () => toggle.setAttribute('aria-expanded', String(menu.classList.contains('active')));
  const close = () => { menu.classList.remove('active'); sync(); };
  toggle.addEventListener('click', sync);
  menu.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('active')) { close(); toggle.focus(); }
  });
  document.addEventListener('click', event => { if (!nav.contains(event.target)) close(); });
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('pageshow', update);
  sync(); update();
})();
