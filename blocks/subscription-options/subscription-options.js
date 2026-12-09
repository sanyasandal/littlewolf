/*
 * Little Wolf subscription options — the Smartrr builder's first step as captured (static-snapshot,
 * dynamic-features row 6). Authoring: row 1 the heading; row 2 the step (heading + description),
 * then one cell per option (image + label; a linked option navigates); further rows are the
 * builder's later steps, kept hidden until the builder is restored (owner D2).
 */
export default function decorate(block) {
  const [headRow, stepRow, ...later] = block.children;
  if (headRow) headRow.className = 'builder-heading';
  if (stepRow) {
    stepRow.className = 'step';
    const [intro, ...opts] = stepRow.children;
    if (intro) intro.className = 'step-intro';
    const options = document.createElement('div');
    options.className = 'options';
    opts.forEach((o, i) => {
      o.className = `option${i === 0 ? ' recurring' : ' prepaid'}`;
      options.append(o);
    });
    stepRow.append(options);
  }
  later.forEach((row) => {
    row.className = 'step later';
    row.hidden = true;
  });
}
