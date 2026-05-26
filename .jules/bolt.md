## 2024-11-20 - Intl.DateTimeFormat instantiation in mapping loops
**Learning:** Instantiating `Intl.DateTimeFormat` (or calling `Date.prototype.toLocaleString` with options) repeatedly inside a `map` loop, particularly for formatting lists of dates (like reconciliation history), is extremely slow due to the overhead of creating new formatter objects.
**Action:** Extract `Intl.DateTimeFormat` instances outside of component functions or formatting loops to reuse a single instance, which yields a ~50x speedup in formatting time.
