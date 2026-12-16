/* Preserve the original expandable service details, while service links remain ordinary links. */
document.querySelectorAll('.prices-item').forEach(item => {
  const row = item.querySelector('.prices-row');
  const button = item.querySelector('.prices-toggle');
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  const name = item.querySelector('h4').textContent.trim();
  function setExpanded(expanded) {
    panel.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', (expanded ? 'Свернуть' : 'Раскрыть') + ' подробности: ' + name);
    button.firstElementChild.textContent = expanded ? '−' : '+';
  }
  setExpanded(false);
  button.hidden = false;
  item.classList.add('is-interactive');
  button.addEventListener('click', () => setExpanded(panel.hidden));
  row.addEventListener('click', event => {
    if (event.target.closest('a, button') || window.getSelection().toString()) return;
    setExpanded(panel.hidden);
  });
});
