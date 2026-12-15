// Older copies of the page still request this script.
(() => {
  const archive = document.querySelector('[data-case-archive]');
  const link = archive?.querySelector('[data-case-archive-fallback]');
  if (!link) return;
  link.href = 'https://wellhead.ru/projects/?swoof=1&product_cat=private-labels';
  link.textContent = 'Показать ещё';
  link.hidden = false;
  archive.querySelector('button')?.remove();
})();
