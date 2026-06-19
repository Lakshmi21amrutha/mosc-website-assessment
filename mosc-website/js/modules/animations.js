export function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.event-card, .saint-item, .completed-card, .kalpana-item, .cal-event-item, .about-mosc-row, .catholicos-inner'
  ).forEach(el => {
    el.classList.add('animate-on-scroll');
    animateOnScroll.observe(el);
  });
}

export function initReadMoreHover() {
  document.querySelectorAll('.read-more').forEach(btn => {
    btn.addEventListener('mouseenter', function () {
      this.style.color = 'var(--red)';
    });
    btn.addEventListener('mouseleave', function () {
      this.style.color = '';
    });
  });
}

export function initTicker() {
  const ticker = document.querySelector('.hero-ticker p');
  if (ticker) {
    ticker.addEventListener('animationend', () => {
      ticker.style.animation = 'none';
      ticker.offsetHeight;
      ticker.style.animation = '';
    });
  }
}
