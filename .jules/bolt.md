
## 2024-05-18 - Optimize Dashboard Profile Chart Aggregation
**Learning:** Re-instantiating `new Date()` sequentially inside loops directly parsing ISO strings causes extremely high CPU allocation and parsing overhead in large client-side data sets. When grouping arrays by dates, an $O(N \times M)$ nested loop mapped across components can drastically slow down component rendering.
**Action:** Replace $O(N \times M)$ nested loops iterating over raw object dates with a single-pass $O(N)$ hash-map using direct string-slicing (`substring(0, 10)`) for ISO date matching where date arithmetic isn't explicitly required. Always use `String(val)` type safety or regex parsing before slicing to preserve stability against invalid properties.
