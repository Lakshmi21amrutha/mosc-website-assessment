export function initUpcomingSlider() {
  const accordion = document.getElementById('eventsAccordion');
  if (!accordion) return;

  accordion.querySelectorAll('.events-accordion__panel.is-strip').forEach(panel => {
    panel.addEventListener('click', () => {
      accordion.querySelectorAll('.events-accordion__panel').forEach(p => {
        p.classList.remove('is-active');
      });
      panel.classList.add('is-active');
    });
  });
}
