const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');

  // Optional: change icon from ☰ to ✕
  if (navLinks.classList.contains('show')) {
    menuToggle.textContent = '✕';
  } else {
    menuToggle.textContent = '☰';
  }
});
