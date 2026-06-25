## 2024-05-30 - [Performance] Chart Data Aggregation
**Learning:** In React components like `app/dashboard/profile/page.js`, nested loops combined with `new Date()` object instantiation in large data processing routines (like aggregating thousands of records into daily stats) create a serious bottleneck, causing N^2 complexity.
**Action:** Replace nested loops and repeated `new Date()` calls with single-pass iteration using hash maps, and leverage direct string slicing (`substring(0, 10)`) when parsing ISO dates.
