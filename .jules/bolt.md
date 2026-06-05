## 2024-05-15 - [Single-Pass Aggregation]
**Learning:** [Nested loops for chart data aggregation scale poorly; $O(N \times M)$ vs $O(N + M)$]
**Action:** [Use single-pass iteration with a pre-initialized hash map (`dayCounts`) to calculate chart distributions efficiently, especially when mapping sets of string dates and unique properties. Replaces multiple iterations using array methods like `.filter` and `.map`]
