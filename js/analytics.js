// Analytics & Event Tracking

// Simple event tracking system
// Replace with Google Analytics, Mixpanel, or other analytics platform

window.trackEvent = (eventName, properties = {}) => {
  console.log('Event:', eventName, properties);

  // If Google Analytics is loaded:
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, properties);
  }

  // If Facebook Pixel is loaded:
  if (typeof fbq !== 'undefined') {
    fbq('track', eventName, properties);
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // Track CTA button clicks
  const ctaButtons = document.querySelectorAll('.btn-primary, .btn-gold, .btn-outline');

  ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
      trackEvent('CTA Click', {
        buttonText: button.textContent.trim(),
        location: getButtonLocation(button)
      });
    });
  });

  // Track pricing tier interactions
  const pricingCards = document.querySelectorAll('.pricing-card');

  pricingCards.forEach(card => {
    const tierName = card.querySelector('.pricing-card__name')?.textContent;

    card.addEventListener('click', () => {
      trackEvent('Pricing Tier Viewed', {
        tier: tierName
      });
    });
  });

  // Track video play clicks
  const videoThumbnails = document.querySelectorAll('.video-thumbnail');

  videoThumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
      const testimonialTitle = thumbnail.parentElement.querySelector('.testimonial-title')?.textContent;
      trackEvent('Video Play', {
        video: testimonialTitle
      });
    });
  });

  // Track scroll depth
  let maxScroll = 0;
  const milestones = [25, 50, 75, 100];
  const trackedMilestones = new Set();

  window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;

    if (scrolled > maxScroll) {
      maxScroll = scrolled;

      milestones.forEach(milestone => {
        if (scrolled >= milestone && !trackedMilestones.has(milestone)) {
          trackedMilestones.add(milestone);
          trackEvent('Scroll Depth', {
            percentage: milestone
          });
        }
      });
    }
  });

  // Track time on page
  let startTime = Date.now();

  window.addEventListener('beforeunload', () => {
    const timeOnPage = Math.round((Date.now() - startTime) / 1000);
    trackEvent('Time on Page', {
      seconds: timeOnPage
    });
  });
});

// Helper function to get button location
function getButtonLocation(button) {
  const section = button.closest('section');
  return section?.id || 'unknown';
}
