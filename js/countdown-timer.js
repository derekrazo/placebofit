// Countdown Timer Functionality

document.addEventListener('DOMContentLoaded', () => {
  const countdownDisplay = document.getElementById('countdown-timer');

  if (!countdownDisplay) return;

  // Set target date - 30 days from now (adjust as needed)
  const now = new Date();
  const targetDate = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));

  // Or set specific date:
  // const targetDate = new Date('2025-12-31T23:59:59');

  const daysElement = document.getElementById('days');
  const hoursElement = document.getElementById('hours');
  const minutesElement = document.getElementById('minutes');
  const secondsElement = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // If countdown is finished
    if (distance < 0) {
      daysElement.textContent = '00';
      hoursElement.textContent = '00';
      minutesElement.textContent = '00';
      secondsElement.textContent = '00';

      // Optional: Show message when timer expires
      const timerMessage = countdownDisplay.querySelector('.text-small');
      if (timerMessage) {
        timerMessage.textContent = 'Enrollment is now open!';
      }

      return;
    }

    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update display with leading zeros
    daysElement.textContent = String(days).padStart(2, '0');
    hoursElement.textContent = String(hours).padStart(2, '0');
    minutesElement.textContent = String(minutes).padStart(2, '0');
    secondsElement.textContent = String(seconds).padStart(2, '0');
  }

  // Update immediately
  updateCountdown();

  // Update every second
  const interval = setInterval(updateCountdown, 1000);

  // Clear interval when page is hidden (performance optimization)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(interval);
    } else {
      updateCountdown();
      setInterval(updateCountdown, 1000);
    }
  });
});
