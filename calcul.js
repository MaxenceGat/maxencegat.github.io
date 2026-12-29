const form = document.querySelector('#calcul');
if (form) {
  const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const update = () => {
    const jours = Number(form.jours.value);
    form.nbJours.value = jours + (jours > 1 ? ' jours' : ' jour');
    form.resultat.value = euros.format(jours * Number(form.tjm.value)) + ' HT';
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
}
