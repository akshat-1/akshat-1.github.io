import { createSimulationLab } from './experiments/simulation.js';
import { loadViewCount, setupProfileMenu, setupThemeToggle } from './theme.js';

setupThemeToggle();
setupProfileMenu();
loadViewCount();
createSimulationLab(document.querySelector('#simulation-root'));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
