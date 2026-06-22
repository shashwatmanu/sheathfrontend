## 2024-05-18 - [Optimize Date parsing and nested loops]
**Learning:** Instantiating Date objects and O(N*M) array iteration inside aggregation functions scales poorly and causes high execution overhead. String slicing provides a fast path for Date formatting.
**Action:** Replace nested loops with single-pass iteration using hash maps, and use string slicing for fast Date string parsing.
