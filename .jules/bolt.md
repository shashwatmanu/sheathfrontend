
## 2024-05-24 - [O(N^2) loops in Recharts Data Aggregation]
**Learning:** In frontend chart components (e.g. `app/dashboard/profile/page.js`), mapping and filtering array data multiple times using nested iterations (like `data.filter`, `data.map`, `usernames.forEach`, and `recentData.forEach`) with nested Date instantiation (`new Date(dateStr)`) incurs severe performance and memory penalties, scaling at O(N*M).
**Action:** Always refactor chart data aggregations into a single-pass iteration. Build a fast lookup dictionary (hash map) to tally counts, and utilize fast string-slicing (`dateStr.substring(0, 10)`) instead of parsing Date objects when handling standardized ISO timestamp formats in hot loops.
