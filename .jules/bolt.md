## 2024-05-18 - Schwartzian Transform for DataModal Sorting
**Learning:** The `DataModal` component performs sorting by doing regex replacements and `parseFloat` inside the `Array.prototype.sort()` callback. This causes an $O(N \log N)$ operation to run expensive string manipulations on every comparison, which is slow for large datasets.
**Action:** Use a Schwartzian Transform (map -> sort -> map) to pre-calculate the parsed numeric and string values in $O(N)$ time before sorting, significantly speeding up the sorting process for large datasets.
