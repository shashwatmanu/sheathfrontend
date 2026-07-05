
## 2024-07-05 - Optimize admin stats aggregation
**Learning:** Nested loops (`.forEach` inside `.map`) combined with expensive `new Date()` calls on large datasets during chart data aggregation (like in `fetchAdminStats`) cause severe performance bottlenecks, leading to slow rendering.
**Action:** Replace nested loops in data aggregation with a single-pass iteration to pre-calculate counts into a hash map ($O(N)$). Use fast-path string slicing (e.g., `substring(0, 10)`) with regex validation instead of instantiating `Date` objects for simple ISO date parsing.
