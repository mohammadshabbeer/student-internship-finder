document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navContent = document.querySelector('.nav-content');

  if (mobileMenuBtn && navContent) {
    mobileMenuBtn.addEventListener('click', () => {
      navContent.classList.toggle('nav-menu-active');
      
      // Toggle icon between bars and close (using text or simple icon logic)
      if (navContent.classList.contains('nav-menu-active')) {
        mobileMenuBtn.innerHTML = '&#10005;'; // X icon
      } else {
        mobileMenuBtn.innerHTML = '&#9776;';  // Hamburger icon
      }
    });

    // Close menu when clicking a link
    const navLinks = navContent.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navContent.classList.remove('nav-menu-active');
        mobileMenuBtn.innerHTML = '&#9776;';
      });
    });
  }

  // Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.style.boxShadow = 'var(--shadow-md)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      } else {
        navbar.style.boxShadow = 'none';
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
      }
    });
  }

  // Set active link based on current URL
  const currentPath = window.location.pathname;
  const navLinksItems = document.querySelectorAll('.nav-links a');
  
  navLinksItems.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (currentPath === linkPath || (currentPath.endsWith('/') && linkPath.endsWith('index.html'))) {
      link.classList.add('active');
    }
  });
});
