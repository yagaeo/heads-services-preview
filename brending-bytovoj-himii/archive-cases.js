const archive = document.querySelector('[data-case-archive]');
const rows = archive.querySelectorAll('template');
const button = archive.querySelector('button[aria-controls]');
const projects = document.getElementById(button.getAttribute('aria-controls'));
let nextRow = 0;

if (rows.length) {
  archive.querySelector('[data-case-archive-fallback]').hidden = true;
  button.hidden = false;

  button.addEventListener('click', () => {
    const row = rows[nextRow].content.cloneNode(true);
    const firstCase = row.querySelector('a');
    projects.append(row);
    nextRow += 1;

    button.disabled = nextRow === rows.length;
    button.hidden = button.disabled;
    firstCase.focus();
  });
}
