
## 2024-07-08 - Optimize chart data aggregation loops
**Learning:** Nested array iterations (e.g., `.map()` inside `.map()`) combined with repetitive string and object instantiation (like `new Date().toISOString()`) can heavily bottleneck frontend state calculations when processing large datasets, operating at O(N * M) time complexity.
**Action:** Replace nested loops with single-pass iteration (O(N)) using hash maps to pre-calculate groupings, and use fast-path string slicing (with regex validation) for extracting data from standard formats like ISO date strings to prevent expensive instantiation overhead.
