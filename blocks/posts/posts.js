/*
 * Little Wolf blog index — the theme's blog excerpts. Authoring: one row per post —
 * cell 1 the linked title (h2) + the date line (h3), cell 2 the excerpt + the
 * "read entire article" link (em → bordered button), cell 3 the meta line (comments, tag).
 */
export default function decorate(block) {
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    row.className = 'post';
    const [head, body, meta] = row.children;
    if (head) head.className = 'post-head';
    if (body) body.className = 'post-body';
    if (meta) meta.className = 'post-meta';
  });
}
