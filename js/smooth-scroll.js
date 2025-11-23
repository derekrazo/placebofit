// Smooth Scroll Functionality

document.addEventListener('DOMContentLoaded', () => {
  // Select all buttons with data-scroll-to attribute
  const scrollButtons = document.querySelectorAll('[data-scroll-to]');

  scrollButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();

      const targetId = button.getAttribute('data-scroll-to');
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        // Smooth scroll to target
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Track CTA click (if analytics is loaded)
        if (window.trackEvent) {
          window.trackEvent('CTA Click', {
            button: button.textContent.trim(),
            target: targetId
          });
        }
      }
    });
  });

  // Also handle hash links
  const hashLinks = document.querySelectorAll('a[href^="#"]');

  hashLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
