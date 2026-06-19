import { initNavbar } from './modules/navbar.js';
import { initUpcomingSlider } from './modules/slider.js';
import { initKalpana } from './modules/kalpana.js';
import { initCalendar } from './modules/calendar.js';
import { initScrollAnimations, initReadMoreHover, initTicker } from './modules/animations.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initUpcomingSlider();
  initKalpana();
  initCalendar();
  initScrollAnimations();
  initReadMoreHover();
  initTicker();
});
