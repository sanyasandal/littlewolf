/*
 * Little Wolf split hero — the Quiz Kit subscription landing: light-blue copy panel (heading, text,
 * "Get started" button) beside a full-height photo. Authoring: row 1 the desktop image and,
 * optionally, the mobile image; row 2 the copy. The button is an authored strong link (the Quiz Kit
 * embed is embed-passthrough; interim tier links to the Shopify page).
 */
export default function decorate(block) {
  const [mediaRow, copyRow] = block.children;
  if (!mediaRow || !copyRow) return;
  mediaRow.className = 'split-media';
  const imgs = mediaRow.querySelectorAll('picture, img');
  if (imgs.length > 1) {
    mediaRow.lastElementChild.classList.add('mobile');
    mediaRow.firstElementChild.classList.add('desktop');
  }
  copyRow.className = 'split-copy';
  block.append(mediaRow);
}
