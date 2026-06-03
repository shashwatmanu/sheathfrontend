## 2024-05-24 - Optimize Chart Data Aggregation
**Learning:** Replacing nested loops and redundant `new Date().toISOString().split('T')[0]` conversions with a single-pass hash map aggregation and fast-path string slicing drastically reduces object allocations and time complexity from O(N * M) to O(N + M).
**Action:** Identify expensive date parsing/formatting and nested loops during data aggregation, extract the operations to a hash map accumulator and perform type-safe string slicing where possible.
