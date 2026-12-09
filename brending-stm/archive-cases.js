const archive = document.querySelector('[data-case-archive]');
const rows = archive.querySelectorAll('template');
const projects = archive.querySelector('#stm-archive-projects');
const button = archive.querySelector('button');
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
