
## 2026-06-02 - Optimize Admin Profile Chart Data Aggregation
**Learning:** In React components dealing with large chart datasets, using array mapping with nested `forEach` loops and repetitive `new Date()` parsing inside the render loop causes severe client-side bottlenecks as data scales. The original code in `app/dashboard/profile/page.js` had an $O(N \times M)$ complexity.
**Action:** Replace nested loops with a single-pass $O(N)$ hash map pre-calculation before building the final chart array. Utilize fast-path string slicing (e.g., `substring(0, 10)`) for ISO date strings instead of instantiating `Date` objects when only the date part is needed.
