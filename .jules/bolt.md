## 2024-05-18 - [Optimization Pattern: Date Formatting]
**Learning:** Instantiating `Intl.DateTimeFormat` or repeatedly calling `Date.prototype.toLocaleString` with an options object inside a loop (like `.map`) causes severe performance bottlenecks.
**Action:** Cache a single `Intl.DateTimeFormat` instance outside the formatting function/component instead.
