const hero = document.querySelector('.hero');

const images = [
  'img/slider1.jpg',
  'img/slider2.jpg',
  'img/slider3.jpg'
];

let current = 0;

function changeBackground() {
  hero.style.opacity = 0; // Mulai fade out
  setTimeout(() => {
    hero.style.backgroundImage = `url('${images[current]}')`;
    hero.style.opacity = 1; // Fade in
    current = (current + 1) % images.length;
  }, 500); // jeda setengah detik biar halus
}

// Atur durasi fade in/out di CSS juga
hero.style.transition = 'opacity 0.5s ease-in-out';

changeBackground();
setInterval(changeBackground, 5000);
