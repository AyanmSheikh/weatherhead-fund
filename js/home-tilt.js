(() => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.landing-placement-tile, .journey-step, .community-grid article')];
  let enabled = false;

  function reset(card) {
    card.classList.remove('is-tilting');
    card.style.removeProperty('--tilt-rotation');
  }

  function move(event) {
    if (!enabled || event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    const magnitude = Math.hypot(x, y);
    card.classList.add('is-tilting');
    card.style.setProperty('--tilt-rotation', magnitude ? `${-y / magnitude} ${x / magnitude} 0 ${Math.min(magnitude, 1) * 3}deg` : '0deg');
  }

  function update() {
    enabled = finePointer.matches && !reducedMotion.matches && CSS.supports('rotate', '1 0 0 3deg');
    cards.forEach(card => {
      card.classList.toggle('tilt-ready', enabled);
      if (!enabled) reset(card);
    });
  }

  cards.forEach(card => {
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', () => reset(card));
    card.addEventListener('pointercancel', () => reset(card));
    card.addEventListener('focusin', () => reset(card));
  });
  finePointer.addEventListener('change', update);
  reducedMotion.addEventListener('change', update);
  update();
})();
