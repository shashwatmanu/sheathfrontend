## 2025-02-20 - Admin Chart Data Aggregation
**Learning:** O(N * M) nested loops utilizing array methods and repetitive Date parsing can be extremely slow for large datasets.
**Action:** Use a single-pass O(N) hash map approach with direct string slicing (`substring(0, 10)`) as a fast path to optimize aggregation logic without losing data structure fidelity.
