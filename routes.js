const columns = 15;
const rows = 9;
const start = 4 * columns + 1;
const goal = 4 * columns + 13;

function campusMap() {
  const map = Array(rows * columns).fill(1);
  for (const row of [1, 2, 6, 7]) {
    for (const column of [2, 3, 6, 7, 10, 11]) map[row * columns + column] = 0;
  }
  for (let column = 5; column <= 9; column++) map[4 * columns + column] = 5;
  return map;
}

function neighbors(cell) {
  const row = Math.floor(cell / columns);
  const col = cell % columns;
  return [[row, col + 1], [row - 1, col], [row + 1, col], [row, col - 1]]
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c < columns)
    .map(([r, c]) => r * columns + c);
}

function findRoute(map, weighted) {
  const distance = Array(map.length).fill(Infinity);
  const parent = Array(map.length).fill(-1);
  const settled = new Set();
  const queue = [start];
  let head = 0;
  distance[start] = 0;
  while (true) {
    let cell;
    if (weighted) {
      let lowest = Infinity;
      for (let i = 0; i < map.length; i++) {
        if (!settled.has(i) && distance[i] < lowest) {
          lowest = distance[i];
          cell = i;
        }
      }
    } else {
      cell = queue[head++];
    }
    if (cell === undefined) break;
    settled.add(cell);
    if (cell === goal) break;
    for (const next of neighbors(cell)) {
      if (map[next] === 0) continue;
      const candidate = distance[cell] + (weighted ? map[next] : 1);
      if (candidate >= distance[next]) continue;
      distance[next] = candidate;
      parent[next] = cell;
      if (!weighted) queue.push(next);
    }
  }
  const path = [];
  if (settled.has(goal)) {
    for (let cell = goal; cell !== -1; cell = parent[cell]) path.push(cell);
    path.reverse();
  }
  return {path, visited: [...settled], minutes: path.slice(1).reduce((sum, cell) => sum + map[cell], 0)};
}
