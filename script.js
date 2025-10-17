// smooth reveal on scroll + active nav highlighting

// IntersectionObserver for reveal
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.18, rootMargin: "0px 0px -60px 0px" });
reveals.forEach(el => revealObserver.observe(el));

// Active nav link on scroll
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

function onScrollActive() {
  const offset = window.innerHeight * 0.35;
  let activeIndex = -1;
  sections.forEach((sec, i) => {
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    if (rect.top <= offset) activeIndex = i;
  });

  navLinks.forEach((a, idx) => {
    a.classList.toggle('active', idx === activeIndex);
  });
}
window.addEventListener('scroll', onScrollActive, { passive: true });
window.addEventListener('load', onScrollActive);

// Smooth anchor offset (account for sticky header)
document.querySelectorAll('.main-nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    const headerOffset = document.querySelector('.site-header').offsetHeight + 12;
    const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
  });
});
