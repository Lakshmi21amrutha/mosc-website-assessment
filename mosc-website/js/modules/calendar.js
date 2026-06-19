export function initCalendar() {
  const dayNumbers = document.querySelectorAll('.day-cell:not(.empty)');

  dayNumbers.forEach(day => {
    day.addEventListener('click', function () {
      dayNumbers.forEach(d => {
        d.style.background = '';
        d.style.color = '';
      });
      this.style.background = 'var(--red)';
      this.style.color = '#fff';
    });
  });

  const yearSelect = document.querySelector('.year-select');
  if (yearSelect && yearSelect.options.length <= 1) {
    for (let y = 2023; y <= 2027; y++) {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      if (y === 2025) opt.selected = true;
      yearSelect.appendChild(opt);
    }
  }
}
