
## 2024-06-19 - Fast-path date parsing and Hash-Map chart aggregations
**Learning:** Instantiating `Date` objects inside loops (like `.map` or `.filter`) over large datasets is extremely expensive. Combined with nested chart aggregation loops $O(N \times M)$, it caused massive slowdowns.
**Action:** Always prefer string slicing for date parsing when data formats are strictly guaranteed (e.g. ISO Strings from DB). Optimize data structures by using single-pass aggregations into O(1) hash-maps instead of iterating across all elements repeatedly. Use `.reduce()` to safely attach parsed metadata without mutating original state arrays.
