## 2024-06-01 - RegEx for Repeated String Includes
**Learning:** Replacing multiple sequential `String.prototype.includes()` calls on `.toLowerCase()` strings inside a frequently called function (like `categorizeError`) with a single `RegExp.test()` using a pre-compiled, module-level regular expression yields a ~1.5x to ~3.5x speedup by reducing string allocations and matching overhead.
**Action:** When evaluating a string against multiple substrings inside loops or high-frequency render paths, group the substrings into a module-level `RegExp` instead of repeating `.includes()`.
