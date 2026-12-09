import { buildAccordionItem } from '../../scripts/accordion.js';

/*
 * Little Wolf accordion — the FAQ band (8 pages); variant `tabs` = the product page's tabs look.
 * Authoring: one row per item — cell 1 the question, cell 2 the answer.
 */
export default function decorate(block) {
  const icon = block.classList.contains('tabs') ? 'leaf' : null;
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    if (row.classList.contains('accordion-item')) return;
    const [titleCell, bodyCell] = row.children;
    if (titleCell) buildAccordionItem(row, titleCell, bodyCell, { icon });
  });
}
