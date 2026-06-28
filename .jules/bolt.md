
## 2024-06-28 - [Optimize chart aggregation loops]
**Learning:** Nested loops and repeated `Date` object parsing for simple static date strings during client-side React data aggregation cause substantial CPU overhead and lock the main thread, especially when mapping arrays with limit=1000 items into chart formats.
**Action:** Replace `new Date(string).toISOString().split('T')[0]` with regex validation and `substring(0, 10)` fast-path slicing. Combine `filter`, `Set`, and nested `map`/`forEach` loops into a single-pass hash map accumulation to reduce algorithmic complexity from O(N*M) to O(N+M).
