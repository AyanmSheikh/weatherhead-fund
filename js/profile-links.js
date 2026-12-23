(() => {
  const profiles = window.weatherheadProfiles || {};
  const slugByName = Object.fromEntries(Object.entries(profiles).map(([slug, p]) => [p.name.toLowerCase(), slug]));
  document.querySelectorAll('.team-card').forEach(card => {
    const heading = card.querySelector('h3');
    if (!heading) return;
    const slug = slugByName[heading.textContent.trim().toLowerCase()];
    if (!slug) return;
    const url = `profile.html?person=${encodeURIComponent(slug)}`;
    const imageBox = card.querySelector('.team-image');
    if (imageBox && !imageBox.closest('a')) {
      const link = document.createElement('a'); link.href = url; link.className = 'profile-photo-link';
      imageBox.parentNode.insertBefore(link, imageBox); link.appendChild(imageBox);
      link.setAttribute('aria-label', `View ${profiles[slug].name} profile`);
    }
    let nameLink = heading.querySelector('a');
    if (!nameLink) { nameLink = document.createElement('a'); nameLink.textContent = heading.textContent.trim(); heading.textContent = ''; heading.appendChild(nameLink); }
    nameLink.href = url; nameLink.removeAttribute('target'); nameLink.removeAttribute('rel');
    nameLink.setAttribute('aria-label', `View ${profiles[slug].name} profile`);
  });
})();
