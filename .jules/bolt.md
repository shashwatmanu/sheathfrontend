## 2026-06-09 - Replace O(N^2) loop with O(N) hash map lookup
**Learning:** Extracting multiple array/object searches from O(N^2) chart data render paths to a single-pass loop utilizing pre-calculated dates reduces redundant array operations by ~20x for large datasets.
**Action:** Use Schwartzian transforms or dictionary lookups over inner .map loops.
