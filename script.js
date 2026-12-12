document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
      menu.focus();
    }
  });
}
const cards = [...document.querySelectorAll('.work-card[data-categories]')];
const filters = [...document.querySelectorAll('.project-filters [data-filter]')];
const status = document.querySelector('.filter-status');
function applyFilter(filter) {
  let visible = 0;
  cards.forEach(card => {
    const matches = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  if (status) status.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
}
filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
if (filters.length) applyFilter('all');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.metrics article,.about-copy,.timeline article,.skill-grid article,.work-card');
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: .08, rootMargin: '0px 0px -24px 0px' });
  revealTargets.forEach(target => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

