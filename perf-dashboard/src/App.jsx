import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { EMPLOYEES } from './data/records';
import DataGrid from './components/DataGrid';

// Lazy-load AnalyticsTab so recharts only downloads when the user clicks that tab
const AnalyticsTab = lazy(() => import('./components/AnalyticsTab'));

export default function App() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeTab, setActiveTab] = useState('grid');

  // Memoized filtering & sorting — skips re-running when only selectedIds or activeTab changes
  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return EMPLOYEES.filter((emp) => {
      const matchDept = department === 'All' || emp.department === department;
      const matchQuery =
        !query ||
        emp.name.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.location.toLowerCase().includes(query);
      return matchDept && matchQuery;
    }).sort((a, b) => {
      let result = 0;
      if (sortBy === 'id') result = a.id - b.id;
      else if (sortBy === 'name') result = a.name.localeCompare(b.name);
      else if (sortBy === 'department') result = a.department.localeCompare(b.department);
      else if (sortBy === 'role') result = a.role.localeCompare(b.role);
      else if (sortBy === 'location') result = a.location.localeCompare(b.location);
      else if (sortBy === 'salary') result = a.salary - b.salary;
      else if (sortBy === 'bonus') {
        const bonusA = Math.round(a.salary * (a.rating / 50));
        const bonusB = Math.round(b.salary * (b.rating / 50));
        result = bonusA - bonusB;
      } else if (sortBy === 'rating') result = a.rating - b.rating;
      else if (sortBy === 'status') result = a.status.localeCompare(b.status);

      return sortDir === 'asc' ? result : -result;
    });
  }, [search, department, sortBy, sortDir]);

  // Memoized KPI stats — only recalculates when filteredRows changes
  const { totalPayroll, avgSalary } = useMemo(() => {
    const total = filteredRows.reduce((sum, emp) => sum + emp.salary, 0);
    return {
      totalPayroll: total,
      avgSalary: filteredRows.length ? Math.round(total / filteredRows.length) : 0,
    };
  }, [filteredRows]);

  // Stable callback — keeps the same function reference across renders so React.memo works
  const handleToggleSelect = useCallback((id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  // Stable sort handler
  const handleSort = useCallback(
    (column) => {
      if (sortBy === column) {
        setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortBy(column);
        setSortDir(['salary', 'bonus', 'rating'].includes(column) ? 'desc' : 'asc');
      }
    },
    [sortBy]
  );

  return (
    <div className="container">
      <header className="header">
        <h1>Employee &amp; Payroll Dashboard</h1>
        <p>3,000 records • {activeTab === 'grid' ? 'Data Grid' : 'Analytics'}</p>
      </header>

      <div className="tabs">
        <button
          className={activeTab === 'grid' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('grid')}
        >
          Data Grid ({filteredRows.length})
        </button>
        <button
          className={activeTab === 'analytics' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics Charts
        </button>
      </div>

      <section className="kpis">
        <div className="kpi-card">
          <span>Matching Rows</span>
          <strong>{filteredRows.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Selected</span>
          <strong>{selectedIds.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Total Payroll</span>
          <strong>${totalPayroll.toLocaleString()}</strong>
        </div>
        <div className="kpi-card">
          <span>Avg Salary</span>
          <strong>${avgSalary.toLocaleString()}</strong>
        </div>
      </section>

      <div className="controls">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, role, or location..."
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="All">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
          <option value="Finance">Finance</option>
          <option value="Operations">Operations</option>
          <option value="HR">HR</option>
        </select>
      </div>

      {activeTab === 'grid' ? (
        <DataGrid
          rows={filteredRows}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          sortBy={sortBy}
          sortDir={sortDir}
          onSort={handleSort}
        />
      ) : (
        <Suspense fallback={<div className="loading">Loading analytics charts...</div>}>
          <AnalyticsTab rows={filteredRows} />
        </Suspense>
      )}
    </div>
  );
}