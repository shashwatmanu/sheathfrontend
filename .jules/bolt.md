## 2025-02-18 - Optimized Admin Chart Aggregation
**Learning:** In React components like `ProfilePage`, aggregating large datasets (e.g., thousands of history records) using nested arrays loops (`O(N*M)`) and repeatedly instantiating `new Date()` within those loops causes severe performance bottlenecks.
**Action:** Replace nested loops in data aggregation with a single-pass iteration (`O(N)`) using a hash map for counts, and utilize fast string parsing (e.g. `substring`) validated by module-level Regex instead of expensive Date instantiations.
