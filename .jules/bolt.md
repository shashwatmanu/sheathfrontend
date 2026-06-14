## 2024-06-14 - [Optimize Chart Data Aggregation]
**Learning:** Refactoring nested loops and repeated `new Date()` instantiations to a single-pass hash map and string slicing yields a significant speedup (e.g., ~23x on 10,000 records). Relying on O(N*M) lookups inside `.map()` for large datasets creates heavy CPU bottlenecks in frontend components.
**Action:** When aggregating large datasets for charts or tables, always use a single-pass iteration with O(1) hash map counts and fast string parsing techniques (like slicing) before returning the final shaped data.
