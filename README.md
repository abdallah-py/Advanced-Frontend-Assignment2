# Employee & Payroll Dashboard

React + Vite app for Assignment 2 (Advanced Frontend). Displays 3,000 employee records with search, department filtering, column sorting, row selection checkboxes, KPI cards, and a Recharts analytics tab.

<img width="1895" height="867" alt="image" src="https://github.com/user-attachments/assets/dc4ec425-a201-40ed-a06a-84f6d58f30e9" />


## Branches

- `main` - initial unoptimized version
- `optimized` - after memoization, virtualization, and lazy loading

## Running locally

```bash
git clone [https://github.com/abdallah-py/Advanced-Frontend-Assignment2.git](https://github.com/abdallah-py/Advanced-Frontend-Assignment2.git)
cd Advanced-Frontend-Assignment2
# cd perf-dashboard  (if package.json is in that subfolder)
npm install
```

Switch branches to compare:

```bash
git checkout main
# or
git checkout optimized
```

Dev server (use this for React DevTools Profiler):

```bash
npm run dev
```

Production build and preview (use this for Lighthouse, Network tab, and `.grid-row` count):

```bash
npm run build
npm run preview
```

## Changes in `optimized`

- Used `React.memo` on `EmployeeRow` (`src/components/EmployeeRow.jsx`) and forwarded the `style` prop from `react-window`.
- Memoized `filteredRows` and the payroll KPIs in `src/App.jsx` with `useMemo`. Also converted `selectedIds` to a `Set` in `src/components/DataGrid.jsx` so checkbox checks are O(1) instead of `includes()`.
- Stabilized `handleToggleSelect`, `handleSort`, and the `Row` renderer with `useCallback`.
- Swapped `rows.map()` for `FixedSizeList` from `react-window` (`height={528}`, `itemSize={44}`) so only visible rows plus overscan stay in the DOM.
- Split `AnalyticsTab` out with `React.lazy` and `Suspense` in `src/App.jsx`, so Recharts only loads when opening the Analytics Charts tab.

## Results

| Metric | main | optimized | Change |
| --- | --- | --- | --- |
| Initial JS (minified) | 681.04 kB | 237.38 kB | -65.1% |
| Initial JS (gzip) | 197.94 kB | 75.06 kB | -62.1% |
| AnalyticsTab chunk | bundled with index | 454.32 kB (127.06 kB gzip) | lazy |
| Total JS | 681.04 kB | 691.70 kB | +1.6% |
| `.grid-row` DOM nodes | 3,001 | 15 | -99.5% |
| Profiler render time | 425.7 ms | 27.9 ms | -93.4% |
| Lighthouse (Mobile) | 75 | 100 | +33.3% |
| FCP / LCP | 1.7 s / 1.7 s | 0.8 s / 0.8 s | -52.9% |
| TBT / Speed Index | 1,270 ms / 1.8 s | 90 ms / 0.8 s | -92.9% / -55.6% |
