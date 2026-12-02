const byId = id => document.getElementById(id);
const algorithms = ['bfs', 'dijkstra'];
const tiles = {0: 'wall', 1: 'open', 5: 'slow'};
let map = campusMap();
let brush = 0;
let results = null;
let selected = 'dijkstra';
let timer;
const cells = map.map((_, index) => {
  const button = document.createElement('button');
  button.disabled = index === start || index === goal;
  button.onclick = () => {
    if (map[index] === brush) return;
    map[index] = brush;
    clearResults('Map changed. Compare routes to see the effect.');
  };
  byId('grid').append(button);
  return button;
});
function draw(visited = [], path = []) {
  const explored = new Set(visited);
  const route = new Set(path);
  cells.forEach((cell, index) => {
    const pin = index === start ? 'G' : index === goal ? 'L' : '';
    cell.className = ['cell', tiles[map[index]], explored.has(index) ? 'explored' : '',
      route.has(index) ? 'route' : '', pin ? 'pin' : ''].join(' ');
    cell.textContent = pin;
    cell.setAttribute('aria-label', 'Row ' + (Math.floor(index / columns) + 1) + ', column ' +
      (index % columns + 1) + ', ' + (pin || tiles[map[index]]));
  });
}
function clearResults(message) {
  clearInterval(timer);
  results = null;
  for (const key of algorithms) {
    byId(key).disabled = true;
    byId(key).setAttribute('aria-pressed', 'false');
    byId(key + 'Result').textContent = '—';
  }
  byId('status').textContent = message;
  draw();
}
function show(key, animate) {
  clearInterval(timer);
  selected = key;
  const result = results[key];
  for (const id of algorithms) byId(id).setAttribute('aria-pressed', String(id === key));
  byId('status').textContent = result.path.length ? 'Outlined squares show explored locations.' : 'Library unreachable. Open a gap in the buildings and try again.';
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    draw(result.visited, result.path);
    return;
  }
  let count = 0;
  draw();
  timer = setInterval(() => {
    count += 8;
    const done = count >= result.visited.length;
    draw(result.visited.slice(0, count), done ? result.path : []);
    if (done) clearInterval(timer);
  }, 40);
}
function compare(animate) {
  results = {bfs: findRoute(map, false), dijkstra: findRoute(map, true)};
  for (const key of algorithms) {
    const {path, minutes} = results[key];
    byId(key).disabled = false;
    byId(key + 'Result').textContent = path.length ? (path.length - 1) + ' steps · ' + minutes + ' min' : 'No route';
  }
  show(selected, animate);
}
for (const button of document.querySelectorAll('[data-cost]')) {
  const choose = () => {
    brush = Number(button.dataset.cost);
    for (const item of document.querySelectorAll('[data-cost]'))
      item.setAttribute('aria-pressed', String(Number(item.dataset.cost) === brush));
  };
  button.onclick = choose;
  if (Number(button.dataset.cost) === brush) choose();
}
for (const key of algorithms) byId(key).onclick = () => show(key, true);
byId('run').onclick = () => compare(true);
byId('reset').onclick = () => {
  map = campusMap();
  selected = 'dijkstra';
  compare(false);
};
compare(false);
