// ========== SCROLL-TRIGGERED REVEAL ANIMATIONS ==========

// Intersection Observer for revealing elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Optionally unobserve after revealing to improve performance
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with .reveal class
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => revealObserver.observe(el));
});


// ========== MOBILE NAVIGATION TOGGLE ==========

const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Toggle hamburger/close icon
    if (navLinks.classList.contains('active')) {
      mobileToggle.textContent = '✕';
      mobileToggle.setAttribute('aria-label', 'Close navigation');

      // Add mobile menu styles dynamically
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'white';
      navLinks.style.padding = '1rem';
      navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      navLinks.style.gap = '1rem';
    } else {
      mobileToggle.textContent = '☰';
      mobileToggle.setAttribute('aria-label', 'Toggle navigation');
      navLinks.style.display = 'none';
    }
  });

  // Close mobile menu when clicking a link
  const navLinkItems = navLinks.querySelectorAll('a');
  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove('active');
        mobileToggle.textContent = '☰';
        navLinks.style.display = 'none';
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container') && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      mobileToggle.textContent = '☰';
      navLinks.style.display = 'none';
    }
  });
}


// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // Don't prevent default for empty hash or #
    if (href === '#' || href === '') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();

      const navHeight = document.querySelector('.site-nav')?.offsetHeight || 0;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// ========== STAT COUNTER ANIMATIONS ==========

function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16); // 60fps
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = Math.round(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.round(current);
    }
  }, 16);
}

// Observe stat elements and animate when visible
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      const target = parseInt(entry.target.dataset.target);
      const suffix = entry.target.dataset.suffix || '';

      animateCounter(entry.target, target);
      entry.target.dataset.animated = 'true';

      // Add suffix after animation completes
      setTimeout(() => {
        entry.target.textContent += suffix;
      }, 2000);

      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// Observe all elements with .stat-number class
document.addEventListener('DOMContentLoaded', () => {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => statObserver.observe(el));
});


// ========== STICKY NAV SHADOW ON SCROLL ==========

let lastScroll = 0;
const nav = document.querySelector('.site-nav');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (nav) {
    if (currentScroll > 50) {
      nav.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }

  lastScroll = currentScroll;
});


// ========== FORM VALIDATION (if forms exist) ==========

const forms = document.querySelectorAll('form');

forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    const emailInput = form.querySelector('input[type="email"]');

    if (emailInput && !emailInput.value.includes('@')) {
      e.preventDefault();
      alert('Please enter a valid email address');
      emailInput.focus();
    }
  });
});


// ========== LAZY LOAD IMAGES (if needed) ==========

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });

  document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
  });
}


// ========== PRICING CARD INTERACTIONS ==========

const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
  // Add hover effect data
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-12px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});


// ========== ACCORDION FUNCTIONALITY (if needed) ==========

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const content = header.nextElementSibling;
    const isOpen = content.style.maxHeight;

    // Close all accordions
    document.querySelectorAll('.accordion-content').forEach(item => {
      item.style.maxHeight = null;
    });

    // Open clicked accordion if it was closed
    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});


// ========== ACCESSIBILITY IMPROVEMENTS ==========

// Add focus visible styles for keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// Add CSS for keyboard navigation focus
const style = document.createElement('style');
style.textContent = `
  body:not(.keyboard-nav) *:focus {
    outline: none;
  }

  body.keyboard-nav *:focus {
    outline: 2px solid var(--blue-700);
    outline-offset: 2px;
  }
`;
document.head.appendChild(style);


// ========== PERFORMANCE: REDUCE MOTION FOR ACCESSIBILITY ==========

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Disable animations for users who prefer reduced motion
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .reveal');
  animatedElements.forEach(el => {
    el.style.animation = 'none';
    el.style.transition = 'none';
    el.classList.add('active'); // Show immediately
  });
}


// ========== DEBUG MODE (remove in production) ==========

// Uncomment to enable debug logging
// console.log('PainFree Protocol™ JS loaded successfully');
// console.log('Reveal elements found:', document.querySelectorAll('.reveal').length);
// console.log('Pricing cards found:', document.querySelectorAll('.pricing-card').length);
