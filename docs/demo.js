// The repository is a local example. Reloading the page resets it.
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = name => '<svg aria-hidden="true"><use href="#' + (name === 'github' ? name : 'icon-' + name) + '"/></svg>';

const themes = $$('.switch-theme');
for (const button of themes) {
  button.onclick = () => {
    const light = document.documentElement.dataset.theme !== 'daylight';
    document.documentElement.dataset.theme = light ? 'daylight' : 'graphite';
    $('meta[name=theme-color]').content = light ? '#ffffff' : '#181923';
    for (const toggle of themes) {
      toggle.title = light ? 'Switch to Graphite theme' : 'Switch to Daylight theme';
      toggle.setAttribute('aria-label', toggle.title);
    }
  };
}

// The same five-column author icons as native/model/authorIcon.ts.
function portrait(email) {
  let hash = 0x811c9dc5;
  for (const character of email) hash = Math.imul(hash ^ character.charCodeAt(0), 0x01000193);
  const hue = (hash >>> 0) % 360;
  const pattern = (hash ^ (hash >>> 16)) | (1 << 8);
  let squares = '';
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (pattern & (1 << (y * 3 + Math.min(x, 4 - x)))) squares += 'M' + (x + .5) + ' ' + (y + .5) + 'h1v1h-1Z';
    }
  }
  return `<svg aria-hidden="true" viewBox="0 0 6 6" style="background:hsl(${hue} 35% 22%)"><path fill="hsl(${hue} 75% 72%)" d="${squares}"/></svg>`;
}

const people = ['Maya Chen', 'Leo Park', 'Nora Reyes', 'Jules Alves'].map(name => {
  const email = name.split(' ')[0].toLowerCase() + '@example.com';
  return { name, email, portrait: portrait(email) };
});
$('.statusbar .avatar').innerHTML = people[0].portrait;

const commits = [
  { title: 'Local changes', lane: 0, parents: [1] },
  { hash: 'a42f81c3', title: 'Refine trail markers', author: 0, age: '2m', lane: 0, parents: [3],
    message: 'Use distinct icons for trailheads and viewpoints at every zoom level.',
    files: ['M src/markers.ts', 'M src/MapView.tsx', 'A assets/trailhead.svg', 'A assets/viewpoint.svg'] },
  { hash: 'c6d3112f', title: 'Keep zoom level on resize', author: 1, age: '9m', lane: 1, parents: [7], ref: 'fix/zoom',
    message: 'Keep the center point and zoom level when the window changes size.', files: ['M src/MapView.tsx'] },
  { hash: '5f6b2141', title: 'Merge offline maps', author: 1, age: '18m', lane: 0, parents: [5, 4],
    message: 'Connect the tile cache and the region picker to the map view.',
    files: ['A src/cache.ts', 'M src/regions.ts', 'A src/RegionPicker.tsx', 'M src/MapView.tsx'] },
  { hash: '91dcb32a', title: 'Cache tiles for offline use', author: 2, age: '32m', lane: 2, parents: [6], ref: 'feat/offline',
    message: 'Read tiles from the local cache when a network connection is unavailable.',
    files: ['A src/cache.ts', 'M src/tiles.ts', 'A tests/cache.test.ts'] },
  { hash: 'a1b50ee2', title: 'Update map controls', author: 0, age: '1h', lane: 0, parents: [7],
    message: 'Group the zoom and compass buttons in the corner of the map.', files: ['M src/MapControls.tsx', 'M src/controls.css'] },
  { hash: '21b78cf4', title: 'Store downloaded regions', author: 2, age: '2h', lane: 2, parents: [9],
    message: 'Save the bounds of downloaded regions and show their names in the picker.', files: ['M src/regions.ts', 'A src/RegionPicker.tsx'] },
  { hash: '4ee962a9', title: 'Show distance in miles', author: 1, age: '3h', lane: 0, parents: [8],
    message: 'Respect the units selected in the trail settings.', files: ['M src/distance.ts', 'M tests/distance.test.ts'] },
  { hash: '2f13cac7', title: 'Add elevation profiles', author: 2, age: '4h', lane: 0, parents: [9], ref: 'v1.4.0',
    message: 'Draw an elevation chart under each route with a matching distance scale.', files: ['A src/Elevation.tsx', 'M src/Trail.tsx', 'A src/elevation.css'] },
  { hash: '17a51b3e', title: 'Draw routes on the map', author: 0, age: '5h', lane: 0, parents: [10],
    message: 'Connect trail coordinates and fit the map to the bounds of the route.', files: ['A src/routes.ts', 'M src/MapView.tsx'] },
  { hash: 'd477b2f6', title: 'Merge trail search', author: 3, age: '6h', lane: 0, parents: [12, 11],
    message: 'Let hikers find trails by town or park name.', files: ['A src/Search.tsx', 'M src/trails.ts'] },
  { hash: 'db526a4a', title: 'Find trails by location', author: 3, age: '7h', lane: 1, color: 3, parents: [13],
    message: 'Match park names and nearby towns as the user types.', files: ['A src/Search.tsx', 'M src/trails.ts'] },
  { hash: '186ba0de', title: 'Tidy up the trail list', author: 1, age: '8h', lane: 0, parents: [13],
    message: 'Group saved trails by region.', files: ['R src/TrailList.tsx', 'M src/list.css'] },
  { hash: '4d0bada5', title: 'Add a trail overview', author: 0, age: '9h', lane: 0, parents: [14], ref: 'v1.3.0',
    message: 'Show the length and difficulty of each trail.', files: ['A src/Trail.tsx', 'M src/trails.ts'] },
  { hash: '875fd81e', title: 'Create the Atlas project', author: 0, age: '1d', lane: 0, parents: [],
    message: 'Start a shared guide to our favorite hiking trails.', files: ['A README.md', 'A src/trails.ts'] },
];

const initialCount = commits.length - 1;
const sampleTime = Date.now();
const changes = ['M src/labels.ts', 'A src/TrailBadge.tsx', 'M src/map.css', 'A tests/labels.test.ts'];
const stagedFiles = new Set(changes.slice(2));
const rows = $('.rows');
const details = $('#commit-details');
const local = $('#changes');
const summary = $('.draft input');
const description = $('.draft textarea');
const commitButton = $('#make-commit');
let selected = 1;
let currentOnly = false;
let visible = [];

function togglePanel(id, open) {
  $('#' + id).hidden = !open;
  $('[aria-controls="' + id + '"]').setAttribute('aria-pressed', open);
}
for (const button of $$('.pane-buttons button')) {
  button.onclick = () => togglePanel(button.getAttribute('aria-controls'), button.getAttribute('aria-pressed') !== 'true');
}
$('#commit-details .icon-button').onclick = () => togglePanel('inspector', false);
const columns = $('.column-options');
document.addEventListener('click', event => {
  if (!columns.contains(event.target)) columns.open = false;
});
columns.onkeydown = event => {
  if (event.key === 'Escape') {
    columns.open = false;
    columns.querySelector('summary').focus();
  }
};
const compact = window.matchMedia('(max-width: 1000px)');
function fitSidebar() {
  togglePanel('browser', !compact.matches);
}
fitSidebar();
compact.addEventListener('change', fitSidebar);
$('.workspace').addEventListener('click', event => {
  if (compact.matches && !event.target.closest('.sidebar')) togglePanel('browser', false);
});

// Parent edges share their lane until the turn at a branch or merge.
const x = commit => 16 + commit.lane * 26;
const lane = commit => `var(--lane-${(commit.color ?? commit.lane) + 1})`;
function graph() {
  const edges = [];
  visible.forEach((id, index) => {
    const from = commits[id];
    for (const parent of from.parents) {
      const to = commits[parent];
      const y = index * 30 + 15;
      const end = visible.indexOf(parent) * 30 + 15;
      const side = from.lane > to.lane ? from : to;
      let d = `M${x(from)} ${y}`;
      if (to.lane > from.lane) d += `H${x(to) - 10}q10 0 10 10V${end}`;
      else if (to.lane < from.lane) d += `V${end - 10}q0 10 -10 10H${x(to)}`;
      else d += 'V' + end;
      edges.push(`<path d="${d}" stroke="${lane(side)}" ${id === 0 ? 'stroke-dasharray="1 3"' : ''}/>`);
    }
  });
  return `<svg class="graph" aria-hidden="true" viewBox="0 0 84 ${visible.length * 30}" preserveAspectRatio="none">${edges.join('')}</svg>`;
}

function renderHistory() {
  visible = [];
  if (changes.length) visible.push(0);
  for (let id = commits.length - 1; id > initialCount; id--) visible.push(id);
  for (let id = 1; id <= initialCount; id++) if (!(currentOnly && id === 2)) visible.push(id);
  rows.innerHTML = graph();
  for (const id of visible) {
    const item = commits[id];
    const head = id === commits[0].parents[0];
    const ref = head ? 'main' : item.ref;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.commit = id;
    button.style.setProperty('--lane', lane(item));
    button.style.setProperty('--position', x(item) / 84);
    const tag = ref?.startsWith('v');
    const badge = ref ? `<span class="ref">${head ? icon('check') : icon(tag ? 'tag' : 'github')}${ref}${head && id === 1 ? icon('github') : ''}</span>` : '';
    const kind = !id ? 'working' : item.parents.length > 1 ? 'merge' : 'author-node';
    const avatar = kind === 'author-node' ? people[item.author].portrait : '';
    button.innerHTML = `<span class="ref-cell">${badge}</span>
      <span class="track"><span class="node ${kind} ${head ? 'head' : ''}">${avatar}</span></span>
      <span class="history-message"><span class="subject"></span>${id
        ? `<code>${item.hash.slice(0, 7)}</code><time>${item.age}</time>`
        : '<span class="total"></span><span class="working-counts"></span><span class="progress"></span>'}</span>`;
    button.querySelector('.subject').textContent = item.title;
    button.onclick = () => select(id);
    rows.append(button);
  }
  $('.commit-total').textContent = commits.length - 1 + ' commits';
  $('.dirty').hidden = !changes.length;
  $('.local-action[data-commit]').hidden = !changes.length;
}

const statuses = { M: 'modified', A: 'added', R: 'renamed' };
function statusCounts(files) {
  return Object.keys(statuses).map(status => [status, files.filter(file => file[0] === status).length]).filter(([, count]) => count);
}
function fileBar(files) {
  const counts = statusCounts(files);
  return '<div class="file-bar">' + counts.map(([s, count]) => `<i class="${s}" style="flex:${count}"></i>`).join('') + '</div>' +
    '<div class="file-counts">' + counts.map(([s, count]) => `<span class="${s}">${count} ${statuses[s]}</span>`).join('') + '</div>';
}
function fileRow(file) {
  const path = file.slice(2);
  const split = path.lastIndexOf('/') + 1;
  const glyph = path.endsWith('.svg') ? 'fileImage' : path.endsWith('.md') ? 'fileText' : 'fileCode';
  return `<span class="file ${file[0]}" title="${statuses[file[0]]}">${icon(glyph)}<span><small>${path.slice(0, split)}</small>${path.slice(split)}</span></span>`;
}

function select(id) {
  if (!visible.includes(id)) {
    setScope(false);
    renderHistory();
    renderChanges();
  }
  selected = id;
  for (const row of $$('.rows button')) row.setAttribute('aria-pressed', Number(row.dataset.commit) === id);
  togglePanel('inspector', true);
  local.hidden = id !== 0;
  details.hidden = id === 0;
  if (!id) return;
  const item = commits[id];
  const author = people[item.author];
  $('#sha').textContent = item.hash;
  $('#subject').textContent = item.title;
  $('#message').textContent = item.message;
  $('#author').textContent = author.name;
  $('#email').textContent = author.email;
  $('.author .avatar').innerHTML = author.portrait;
  const date = new Date(item.date ?? sampleTime - parseInt(item.age) * {m: 60000, h: 3600000, d: 86400000}[item.age.at(-1)]);
  $('#date').textContent = date.toLocaleString();
  $('#date').dateTime = date.toISOString();
  $('#parents').replaceChildren();
  if (item.parents.length) $('#parents').append(item.parents.length === 1 ? 'parent: ' : 'parents: ');
  for (const parent of item.parents) {
    const button = document.createElement('button');
    button.textContent = commits[parent].hash;
    button.onclick = () => select(parent);
    $('#parents').append(button);
  }
  $('#commit-details .files').innerHTML = fileBar(item.files) + '<ul>' + item.files.map(file => '<li>' + fileRow(file) + '</li>').join('') + '</ul>';
}
for (const button of $$('[data-commit]')) {
  button.onclick = () => {
    if (compact.matches) togglePanel('browser', false);
    select(button.matches('.current') ? commits[0].parents[0] : Number(button.dataset.commit));
  };
}

function renderChanges() {
  if (!changes.length) return;
  $('.total').textContent = changes.length;
  $('.working-counts').innerHTML = statusCounts(changes).map(([s, count]) =>
    `<span title="${count} ${statuses[s]}"><b class="${s}">${s === 'M' ? '✎' : '+'}</b> ${count}</span>`
  ).join('');
  $('.progress').textContent = `${stagedFiles.size} of ${changes.length} staged`;
  $('.local-action[data-commit]').textContent = `Local changes (${changes.length})`;
  $('#changes .inspector-title span').textContent = changes.length;
  $('#changes .files').innerHTML = fileBar(changes);
  for (const group of $$('.stage-group')) {
    const staged = group.id === 'staged-files';
    const files = changes.filter(file => stagedFiles.has(file) === staged);
    group.querySelector('.file-heading span').textContent = '(' + files.length + ')';
    group.querySelector('button').disabled = files.length === 0;
    group.querySelector('button').onclick = () => {
      for (const file of files) staged ? stagedFiles.delete(file) : stagedFiles.add(file);
      renderChanges();
    };
    group.querySelector('ul').replaceChildren(...files.map(file => {
      const li = document.createElement('li');
      const action = staged ? 'Unstage' : 'Stage';
      const button = document.createElement('button');
      button.setAttribute('aria-label', action + ' ' + file.slice(2));
      button.innerHTML = fileRow(file) + '<span>' + action + '</span>';
      button.onclick = () => {
        staged ? stagedFiles.delete(file) : stagedFiles.add(file);
        renderChanges();
      };
      li.append(button);
      return li;
    }));
  }
  updateCommitButton();
}
function updateCommitButton() {
  $('.draft-title span').textContent = summary.value.length + '/72';
  const n = stagedFiles.size;
  commitButton.disabled = !n || !summary.value.trim();
  commitButton.textContent = !n ? 'Stage files to commit' : !summary.value.trim() ? 'Enter a commit summary' : `Commit ${n} file${n === 1 ? '' : 's'}`;
}
summary.oninput = updateCommitButton;
commitButton.onclick = () => {
  const id = commits.length;
  commits.push({ title: summary.value.trim(), message: description.value.trim(), files: [...stagedFiles],
    hash: (0x67481bc9 + id * 974381).toString(16), author: 0, age: 'now', date: Date.now(), lane: 0, parents: commits[0].parents });
  commits[0].parents = [id];
  $('#ahead').textContent = id - initialCount;
  for (const file of stagedFiles) changes.splice(changes.indexOf(file), 1);
  stagedFiles.clear();
  summary.value = description.value = '';
  renderHistory();
  renderChanges();
  select(id);
  rows.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
};

const filter = $('.filter input');
const groups = $$('.ref-list details');
const initiallyOpen = groups.map(group => group.open);
filter.oninput = () => {
  const query = filter.value.trim().toLowerCase();
  groups.forEach((group, index) => {
    const options = [...group.querySelectorAll('button')];
    for (const option of options) option.hidden = !option.textContent.toLowerCase().includes(query);
    const count = options.filter(option => !option.hidden).length;
    group.hidden = !count;
    group.querySelector('summary small').textContent = count;
    group.open = query ? !!count : initiallyOpen[index];
  });
  $('.no-stash').hidden = !!query;
  $('.ref-list p').hidden = groups.some(group => !group.hidden);
};
function setScope(value) {
  currentOnly = value;
  $('#scope span').textContent = value ? 'Current branch' : 'All branches';
  $('#scope').setAttribute('aria-pressed', value);
}
$('#scope').onclick = () => {
  setScope(!currentOnly);
  renderHistory();
  renderChanges();
  select(visible.includes(selected) ? selected : commits[0].parents[0]);
};

const search = $('#search-form');
const query = search.querySelector('input');
let matches = [];
let match = 0;
function find(direction) {
  matches = visible.filter(id => id && commits[id].title.toLowerCase().includes(query.value.toLowerCase()));
  match = direction && matches.length ? (match + direction + matches.length) % matches.length : 0;
  if (query.value && matches.length) select(matches[match]);
  search.querySelector('output').textContent = !query.value ? '' : matches.length ? `${match + 1} of ${matches.length}` : 'No matches';
}
function toggleSearch(open) {
  search.hidden = !open;
  $('#search-history').setAttribute('aria-expanded', open);
  if (open) { query.focus(); find(0); }
  else $('#search-history').focus();
}
$('#search-history').onclick = () => toggleSearch(true);
query.oninput = () => find(0);
search.onsubmit = event => { event.preventDefault(); find(1); };
search.querySelector('[aria-label="Previous match"]').onclick = () => find(-1);
search.querySelector('[aria-label="Close search"]').onclick = () => toggleSearch(false);
search.onkeydown = event => { if (event.key === 'Escape') toggleSearch(false); };

renderHistory();
renderChanges();
select(selected);
