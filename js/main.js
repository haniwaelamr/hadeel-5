document.addEventListener('DOMContentLoaded', function () {
  const menu = document.querySelector('#menu');
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar a');

  // menu toggle (preserve existing behavior)
  if (menu && navbar) {
    menu.addEventListener('click', () => {
      menu.classList.toggle('fa-times');
      navbar.classList.toggle('active');
      const expanded = menu.classList.contains('fa-times');
      menu.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // highlight active nav link based on current file name
  const currentFile = location.pathname.split('/').pop(); // e.g. "course.html"
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    
    // compare href filename (handles relative links like "home.html")
    if (linkHref === currentFile || (currentFile === '' && linkHref === 'home.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }

    // close mobile nav when a link is clicked
    link.addEventListener('click', () => {
      if (navbar.classList.contains('active')) {
        navbar.classList.remove('active');
        menu.classList.remove('fa-times');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // keep old behavior: remove menu state on scroll
  window.addEventListener('scroll', () => {
    if (menu) menu.classList.remove('fa-times');
    if (navbar) navbar.classList.remove('active');
  });
});
