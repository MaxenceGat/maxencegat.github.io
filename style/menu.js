// Ferme le menu « Guides » avec Échap ou en cliquant ailleurs.
const menu = document.querySelector('.menu-guides');
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
