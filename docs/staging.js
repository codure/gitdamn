// The sample is local. Each pair is the old and new version of one line.
(() => {
  const editor = document.querySelector('.stage-editor');
  const hunks = [...editor.querySelectorAll('.hunk')];
  const fileButton = editor.querySelector('.stage-head button');
  const sample = [
    '<b>export const</b> trail = {',
    "  name: <i>'Cedar Ridge'</i>,",
    ["  color: <i>'<mark>slate</mark>'</i>,", "  color: <i>'<mark>indigo</mark>'</i>,"],
    '  width: <em>3</em>,',
    '  distance: <em>18</em>,',
    '}',
    '',
    '<b>type</b> Trail = <b>typeof</b> trail',
    '',
    '<b>export function</b> <u>label</u>(trail: Trail) {',
    "  <b>if</b> (!trail.name) <b>return</b> <i>'Untitled'</i>",
    '',
    ['  <b>return</b> trail.name', '  <b>return</b> trail.name<mark>.<u>trim</u>()</mark>'],
    '}',
  ];
  const staged = new Set();
  let source = 'unstaged';
  let view = 'diff';
  let mode = 'hunk';

  function lines(start, end, hunk) {
    const split = view === 'diff' && mode === 'split';
    const unified = view === 'diff' && !split;
    return sample.slice(start - 1, end).map((text, index) => {
      const number = String(start + index).padStart(2);
      const row = (content, kind = '') => {
        const gutter = unified ? (kind === 'add' ? '  ' : number) + '  ' + (kind === 'del' ? '  ' : number) : number;
        return `<div class="stage-row ${kind}" data-n="${gutter}"><code>${content}</code></div>`;
      };
      if (Array.isArray(text)) {
        const inIndex = staged.has(hunk);
        if (view === 'diff' && inIndex === (source === 'staged')) return row(text[0], 'del') + row(text[1], 'add');
        text = source === 'unstaged' || inIndex ? text[1] : text[0];
      }
      return split ? row(text) + row(text) : row(text);
    }).join('');
  }

  function render() {
    if (!staged.size) source = 'unstaged';
    if (staged.size === hunks.length) source = 'staged';
    const action = source === 'staged' ? 'Unstage' : 'Stage';
    const hunkView = view === 'diff' && mode === 'hunk';
    editor.dataset.source = source;
    editor.dataset.mode = view === 'file' ? 'file' : mode;
    editor.querySelector('#staged').textContent = `${staged.size} of ${hunks.length} hunks staged`;
    fileButton.textContent = action + ' File';
    for (const button of editor.querySelectorAll('.stage-tools button')) {
      const data = button.dataset;
      button.setAttribute('aria-pressed', String(data.source === source || data.view === view || data.mode === mode));
      button.disabled = data.source === 'staged' && !staged.size || data.source === 'unstaged' && staged.size === hunks.length;
    }
    hunks.forEach((hunk, index) => {
      hunk.hidden = hunkView && staged.has(hunk) !== (source === 'staged');
      const button = hunk.querySelector('button');
      button.textContent = action + ' Hunk';
      button.setAttribute('aria-label', `${action} ${hunk.dataset.change} hunk`);
      hunk.querySelector('.stage-lines').innerHTML = index ? lines(10, 14, hunk) : lines(1, 6, hunk);
      if (hunk.hidden && button === document.activeElement) {
        editor.querySelector('[data-source]:not([aria-pressed=true])').focus({ preventScroll: true });
      }
    });
    editor.querySelector('.stage-context').innerHTML = hunkView ? '' : lines(7, 9);
  }

  editor.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    if (data.source) source = data.source;
    if (data.view) view = data.view;
    if (data.mode) mode = data.mode;
    if (button.classList.contains('stage-action')) {
      const targets = button === fileButton ? hunks : [button.closest('.hunk')];
      for (const hunk of targets) source === 'staged' ? staged.delete(hunk) : staged.add(hunk);
    }
    render();
  });
  render();
})();
