document.querySelector('.scroll-btn.left').addEventListener('click', function() {
  document.getElementById('beritaScroll').scrollBy({ left: -270, behavior: 'smooth' });
});

document.querySelector('.scroll-btn.right').addEventListener('click', function() {
  document.getElementById('beritaScroll').scrollBy({ left: 270, behavior: 'smooth' });
});
