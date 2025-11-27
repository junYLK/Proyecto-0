// Menú móvil
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
btn.addEventListener('click', () => links.classList.toggle('open'));

// Animación de scroll para las secciones
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Efecto de scroll en el header
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(10, 15, 31, 0.95)';
    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
  } else {
    header.style.background = 'rgba(10, 15, 31, 0.9)';
    header.style.boxShadow = 'none';
  }
});