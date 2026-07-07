## 2024-07-08 - Chart Aggregation Optimization
**Learning:** Replacing nested loops for chart aggregation reduces complexity from O(N * M) to O(N + M). Using fast-path string slicing for dates instead of new Date().toISOString() inside iteration loops avoids major CPU/memory overhead.
**Action:** When mapping over data sets to build charts, pre-calculate values into a hashmap first instead of searching inner arrays repeatedly.
