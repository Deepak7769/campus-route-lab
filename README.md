# Campus Route Lab

[Launch the interactive demo](https://deepak7769.github.io/campus-route-lab/)

Explore a model campus where the fewest steps and the fastest walk can lead to different routes. Breadth-first search minimizes steps. Dijkstra minimizes simulated travel time.

## Try it

Compare the two routes from gate to library. On the default map, BFS takes 12 steps and 32 minutes. Dijkstra takes 14 steps and 14 minutes. Paint crowds, buildings or open squares and compare again.

## Run locally

Open index.html in a browser. The site uses plain HTML, CSS and JavaScript and runs offline.

## Implementation

- routes.js defines the map, four-directional neighbors, queue-based BFS, table-based Dijkstra and path reconstruction.
- app.js handles editing, animation and route statistics.
- index.html defines the interface and styles.

BFS takes O(V + E) time. Dijkstra scans the distance table for its next vertex and takes O(V² + E) time. Both use O(V) auxiliary space.
