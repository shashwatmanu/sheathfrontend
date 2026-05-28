## 2025-05-28 - Fast-Path Date Parsing and Single-Pass Aggregation
**Learning:** Instantiating `new Date()` within large iterative blocks causes considerable CPU overhead. In nested loops, this impact compounds to become a significant performance bottleneck (e.g., $O(N \times M)$).
**Action:** Replace nested loops with single-pass hash map aggregations ($O(N)$) and use fast-path string operations (like `substring(0, 10)`) when parsing validated ISO date strings to eliminate expensive memory allocations and speed up rendering.
