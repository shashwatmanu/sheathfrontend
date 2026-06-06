## 2024-06-06 - Schwartzian Transform for Data Table Sorting
**Learning:** In React components like `DataModal`, calling `parseFloat` and `.replace` regex methods repeatedly inside a `.sort` callback over large data arrays causes performance degradation because the operations execute O(N log N) times.
**Action:** Use the Schwartzian Transform pattern `result.map(...).sort(...).map(...)` to pre-calculate normalized data types. This reduces expensive regex parsing into a linear O(N) path before sorting.
