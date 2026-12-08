'use strict';

// Keep the site's popup and validation while keeping staging submissions local.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('form.elementor-form')) return;

  event.preventDefault();
  event.stopImmediatePropagation();

  let result = form.querySelector('[data-preview-result]');
  if (!result) {
    result = document.createElement('p');
    result.dataset.previewResult = '';
    result.setAttribute('role', 'status');
    form.append(result);
  }
  result.textContent = 'Демонстрационная форма. Данные остались в браузере.';
}, true);

jQuery(($) => {
  $('#top-bar-content #menu-item-14601 a').on('click', (event) => {
    event.preventDefault();
    window.elementorProFrontend?.modules.popup?.showPopup({ id: 14570 });
  });

  const contactLink = document.querySelector('.printTextBlock');
  if (contactLink) contactLink.href = 'https://wellhead.ru/new-customers/';
});
