## 2025-02-28 - Optimize Admin Chart Aggregation
**Learning:** Nested array iterations (`last7Days.map` wrapping `recentData.forEach`) containing repeated high-overhead operations (like `new Date().toISOString()`) severely bottleneck performance ($O(N \times M)$) when aggregating chart data for many records.
**Action:** Replace nested loops with a single-pass $O(N + M)$ pre-calculation using a hash map, and use fast-path string slicing (`substring(0, 10)`) with robust fallbacks instead of full Date instantiation inside loops.
