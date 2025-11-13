// Typing Animation
const typing = document.getElementById('typing');
const texts = ['Front-End Developer', 'MERN Stack Learner', 'Creative Designer'];
let index = 0, charIndex = 0, isDeleting = false;

function type() {
  const current = texts[index];
  typing.textContent = current.slice(0, charIndex);
  if (!isDeleting && charIndex < current.length) charIndex++, setTimeout(type, 100);
  else if (isDeleting && charIndex > 0) charIndex--, setTimeout(type, 60);
  else {
    isDeleting = !isDeleting;
    if (!isDeleting) index = (index + 1) % texts.length;
    setTimeout(type, 1000);
  }
}
type();

// Dark / Light Mode
const toggle = document.getElementById('modeToggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add('visible');
  });
});
