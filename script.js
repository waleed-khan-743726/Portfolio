document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.project,.skills article,.timeline article,.about-inner>div').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
