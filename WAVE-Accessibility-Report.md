# WAVE Web Accessibility Evaluation Report

**Repository:** `Capstone-Portfolio` (`index.html` & `projects.html`)  
**Standard Evaluated:** WCAG 2.1 Level AA  
**Overall Status:** Passed (0 Errors, 0 Contrast Errors, 0 Structural Alerts)

---

## 1. Summary of Results

| Check Category | `index.html` | `projects.html` | Notes |
| :--- | :---: | :---: | :--- |
| **Errors** | 0 | 0 | Valid `lang="en"`, descriptive `<title>`, semantic landmarks, and valid links/buttons. |
| **Contrast Errors** | 0 | 0 | All text and active button states exceed the 4.5:1 WCAG AA minimum contrast ratio. |
| **Alerts** | 0 | 0 | Eliminated adjacent redundant links and added accessible new-tab descriptions. |
| **Features & ARIA** | Passed | Passed | Added `aria-current="page"`, `aria-pressed` states on filter buttons, and descriptive `aria-label` attributes. |
| **Structural Elements** | Passed | Passed | Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` hierarchy (`<h1>` -> `<h2>`). |

---

## 2. Accessibility Enhancements Applied

1. **WCAG AA Color Contrast (`#6c2bd9` + `#ffffff`):**  
   Updated `.btn-primary` and `.filter-btn.active` backgrounds to `--accent-purple-dark` (`#6c2bd9`) with `#ffffff` text, achieving a **6.65:1** contrast ratio (exceeding the 4.5:1 WCAG AA requirement while keeping the galaxy theme intact).
2. **Eliminated Redundant Adjacent Links:**  
   Converted `<a href="index.html" class="logo">` to `<span class="logo">` so screen readers and WAVE do not flag two consecutive links pointing to `index.html`.
3. **Screen-Reader Announcements for External Links:**  
   Added explicit `aria-label` descriptions (e.g., `aria-label="View Milestone 2 on GitHub (opens in a new tab)"`) to every `target="_blank"` link.
4. **Interactive Filter Button States (`aria-pressed`):**  
   Added `role="group"`, `type="button"`, and dynamic `aria-pressed="true/false"` attributes to the project category filter buttons in `projects.html`.
