const toggle = document.getElementById('toggleBtn');
const nav = document.getElementById('primary-nav');

toggle.addEventListener('click', () => {
    const showing  = nav.classList.toggle('show');
    toggle.setAttribute('aria-expanded', showing ? 'true' : 'false');
});

let slides = document.querySelectorAll('.slide');
let currentSlide = 0;
let nextBtn = document.querySelector('.next');
let prevBtn = document.querySelector('.prev');

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// Next button
nextBtn.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

// Prev button
prevBtn.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// Auto-slide every 4 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 4000);