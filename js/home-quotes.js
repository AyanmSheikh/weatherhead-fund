/* What members say: rotate the quotes, and hold still while someone is reading. */
(() => {
  const box = document.querySelector('.quote-rotator');
  if (!box) return;
  const slides = [...box.querySelectorAll('.quote-slide')];
  const dots = [...box.querySelectorAll('.quote-dots button')];
  const SECONDS = 6;
  const canHover = window.matchMedia('(hover: hover)').matches;
  let index = 0, timer = null, hovering = false, focused = false;
  let stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = next => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    dots.forEach((dot, i) => i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
  };
  const schedule = () => {
    clearInterval(timer);
    timer = null;
    if (stopped || hovering || focused || document.hidden) return;
    timer = setInterval(() => {
      if (canHover && box.matches(':hover')) return;
      show(index + 1);
    }, SECONDS * 1000);
  };
  box.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovering = true; schedule(); } });
  box.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  box.addEventListener('focusin', event => { focused = event.target.matches(':focus-visible'); schedule(); });
  box.addEventListener('focusout', () => { focused = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  dots.forEach((dot, i) => dot.addEventListener('click', event => {
    show(i);
    // On a touch screen there is no cursor to hold it, so a tap stops the rotation.
    if (event.pointerType === 'touch') stopped = true;
    schedule();
  }));
  schedule();
})();
