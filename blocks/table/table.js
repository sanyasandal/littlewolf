/* Little Wolf table — a plain data table inside rich text (privacy policy). */
export default function decorate(block) {
  const table = document.createElement('table');
  [...block.children].forEach((row) => {
    const tr = document.createElement('tr');
    [...row.children].forEach((cell) => {
      const td = document.createElement('td');
      td.append(...cell.childNodes);
      tr.append(td);
    });
    table.append(tr);
  });
  block.textContent = '';
  block.append(table);
}
