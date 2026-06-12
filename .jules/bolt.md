
## 2024-06-12 - [Replace Nested Loops with Single-Pass Optimization]
**Learning:** Instantiating `Date` objects inside nested loops (`map` + `forEach`) for large arrays (e.g. `chartData` aggregation) causes massive O(N * M) performance degradation.
**Action:** Always refactor nested loops into O(N) single-pass single-iteration loops using HashMaps/Sets, and use string slicing (e.g., `substring(0,10)`) as a fast path for static ISO date parsing when possible to avoid expensive memory allocation.
