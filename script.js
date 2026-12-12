document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
const targets = document.querySelectorAll('.metrics article,.about-copy,.timeline article,.skill-grid article,.work-card');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
targets.forEach(target => { target.classList.add('reveal'); observer.observe(target); });
