## 2025-02-18 - Caching Intl.DateTimeFormat
**Learning:** `Date.prototype.toLocaleString()` and `new Intl.DateTimeFormat()` have significant performance overhead when called repeatedly inside render loops or large data maps (~40x slower).
**Action:** Extract `Intl.DateTimeFormat` into a module-level constant and reuse its `.format(date)` method, while ensuring a type-check fallback `!Number.isNaN(date.getTime())` since `.format()` throws a `RangeError` on invalid dates.
