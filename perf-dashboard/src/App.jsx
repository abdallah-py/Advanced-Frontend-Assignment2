import { useState } from 'react';
import { EMPLOYEES } from './data/records';
import DataGrid from './components/DataGrid';
import AnalyticsTab from './components/AnalyticsTab';

export default function App() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeTab, setActiveTab] = useState('grid');

  // Unmemoized filtering & sorting — runs on EVERY render
  const handleSort = (column) => {
    if (sortBy === column) {
        setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
        setSortBy(column);
        setSortDir(['salary', 'bonus', 'rating'].includes(column) ? 'desc' : 'asc');
    }
    };
  const query = search.trim().toLowerCase();
  const filteredRows = EMPLOYEES.filter((emp) => {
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

  // Unmemoized KPI & chart stats — runs on EVERY render
  const totalPayroll = filteredRows.reduce((sum, emp) => sum + emp.salary, 0);
  const avgSalary = filteredRows.length ? Math.round(totalPayroll / filteredRows.length) : 0;

  const deptMap = {};
  for (const emp of filteredRows) {
    if (!deptMap[emp.department]) {
      deptMap[emp.department] = { department: emp.department, count: 0, totalSalary: 0 };
    }
    deptMap[emp.department].count += 1;
    deptMap[emp.department].totalSalary += emp.salary;
  }
  const departmentStats = Object.values(deptMap).map((d) => ({
    department: d.department,
    count: d.count,
    avgSalary: Math.round(d.totalSalary / d.count),
  }));

  // Unstable callback — new function created on every render
  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
        <div className="kpi-card"><span>Matching Rows</span><strong>{filteredRows.length}</strong></div>
        <div className="kpi-card"><span>Selected</span><strong>{selectedIds.length}</strong></div>
        <div className="kpi-card"><span>Total Payroll</span><strong>${totalPayroll.toLocaleString()}</strong></div>
        <div className="kpi-card"><span>Avg Salary</span><strong>${avgSalary.toLocaleString()}</strong></div>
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
        <AnalyticsTab rows={filteredRows} />
      )}
    </div>
  );
}  
// test