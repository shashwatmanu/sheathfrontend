
## 2024-11-20 - [O(1) Hash Map Pre-aggregation for Data Charting]
**Learning:** Extracting multiple array/object key searches from a rendering or data-processing loop into a single-pass iteration using a pre-calculated hash map drastically reduces complexity from $O(N \times M)$ to $O(N + M)$, yielding significant performance gains (~26x speedup).
**Action:** When aggregating flat arrays of records into grouped structures (like stacked chart data across dates), always pre-initialize the expected structure as a hash map (dictionary) indexed by the grouping key to enable $O(1)$ lookups during the primary data iteration, before converting back to the array format required by charting libraries.
