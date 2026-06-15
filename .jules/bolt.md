
## 2024-06-15 - Optimize chart data aggregation loops
**Learning:** Nested array iterations (`last7Days.map` inside `recentData.forEach`) for chart aggregation create severe $O(N \times M)$ overhead, taking >1000ms for just a few thousand records, significantly blocking the main thread. Additionally, repeatedly invoking `new Date()` within loops for ISO strings has substantial allocation overhead compared to direct string slicing.
**Action:** Always refactor nested iteration for data counting into single-pass hash map accumulation, achieving $O(N + M)$ performance. Pre-calculate values like dates using `.reduce()` to prevent state mutation, and use string slicing for fast path date validation when parsing.
