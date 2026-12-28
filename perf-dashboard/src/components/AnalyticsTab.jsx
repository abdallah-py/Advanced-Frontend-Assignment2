import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const STATUS_COLORS = {
  Active: '#10b981',
  Remote: '#3b82f6',
  'On Leave': '#f59e0b',
};

export default function AnalyticsTab({ rows }) {
  if (!rows.length) {
    return (
      <div className="loading">
        No employees match the current filters. Try clearing your search or department filter.
      </div>
    );
  }

  // 1. Department stats (count, total payroll, avg salary, avg rating)
  const deptMap = {};
  for (const emp of rows) {
    if (!deptMap[emp.department]) {
      deptMap[emp.department] = {
        department: emp.department,
        count: 0,
        totalSalary: 0,
        totalRating: 0,
      };
    }
    deptMap[emp.department].count += 1;
    deptMap[emp.department].totalSalary += emp.salary;
    deptMap[emp.department].totalRating += emp.rating;
  }
  const departmentStats = Object.values(deptMap)
    .map((d) => ({
      department: d.department,
      count: d.count,
      share: Math.round((d.count / rows.length) * 1000) / 10,
      totalPayroll: d.totalSalary,
      avgSalary: Math.round(d.totalSalary / d.count),
      avgRating: Math.round((d.totalRating / d.count) * 100) / 100,
    }))
    .sort((a, b) => b.count - a.count);

  const salaryByDept = [...departmentStats].sort((a, b) => b.avgSalary - a.avgSalary);

  // 2. Status breakdown
  const statusMap = { Active: 0, Remote: 0, 'On Leave': 0 };
  for (const emp of rows) {
    statusMap[emp.status] = (statusMap[emp.status] || 0) + 1;
  }
  const statusData = Object.entries(statusMap)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      value,
      pct: Math.round((value / rows.length) * 1000) / 10,
    }));

  // 3. Location salary stats
  const locMap = {};
  for (const emp of rows) {
    if (!locMap[emp.location]) {
      locMap[emp.location] = { location: emp.location, count: 0, totalSalary: 0 };
    }
    locMap[emp.location].count += 1;
    locMap[emp.location].totalSalary += emp.salary;
  }
  const locationStats = Object.values(locMap)
    .map((l) => ({
      location: l.location,
      count: l.count,
      avgSalary: Math.round(l.totalSalary / l.count),
    }))
    .sort((a, b) => b.avgSalary - a.avgSalary);

  // 4. Performance rating histogram
  const ratingBuckets = [
    { range: '2.5–2.9', min: 2.5, max: 2.99, count: 0 },
    { range: '3.0–3.4', min: 3.0, max: 3.49, count: 0 },
    { range: '3.5–3.9', min: 3.5, max: 3.99, count: 0 },
    { range: '4.0–4.4', min: 4.0, max: 4.49, count: 0 },
    { range: '4.5–5.0', min: 4.5, max: 5.01, count: 0 },
  ];
  let ratingSum = 0;
  for (const emp of rows) {
    ratingSum += emp.rating;
    const bucket = ratingBuckets.find((b) => emp.rating >= b.min && emp.rating <= b.max);
    if (bucket) bucket.count += 1;
  }

  // Quick summary insights
  const topDept = salaryByDept[0];
  const topLocation = locationStats[0];
  const avgRating = (ratingSum / rows.length).toFixed(2);
  const activePct = Math.round(((statusMap.Active || 0) / rows.length) * 100);

  return (
    <div className="analytics-wrapper">
      <div className="insights-strip">
        <div className="insight-card">
          <span>Highest-Paying Dept</span>
          <strong>{topDept.department}</strong>
          <small>${topDept.avgSalary.toLocaleString()} avg</small>
        </div>
        <div className="insight-card">
          <span>Top-Paying Location</span>
          <strong>{topLocation.location}</strong>
          <small>${topLocation.avgSalary.toLocaleString()} avg</small>
        </div>
        <div className="insight-card">
          <span>Avg Performance Rating</span>
          <strong>{avgRating} / 5.0</strong>
          <small>Across {rows.length.toLocaleString()} staff</small>
        </div>
        <div className="insight-card">
          <span>Active On-Site Staff</span>
          <strong>{activePct}%</strong>
          <small>{(statusMap.Active || 0).toLocaleString()} active employees</small>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3>Employees by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="department" interval={0} tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip
                formatter={(value, _name, props) => [
                  `${value.toLocaleString()} (${props.payload.share}%)`,
                  'Employees',
                ]}
              />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Average Salary by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salaryByDept}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="department" interval={0} tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
              <Tooltip
                formatter={(value, _name, props) => [
                  `$${value.toLocaleString()} (Total: $${Math.round(
                    props.payload.totalPayroll / 1_000_000
                  )}M)`,
                  'Avg Salary',
                ]}
              />
              <Bar dataKey="avgSalary" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Work Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={3}
                label={({ name, pct }) => `${name} (${pct}%)`}
              >
                {statusData.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#6b7280'} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name, props) => [
                  `${value.toLocaleString()} (${props.payload.pct}%)`,
                  name,
                ]}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Average Salary by Location</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationStats} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
              <YAxis type="category" dataKey="location" width={78} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value, _name, props) => [
                  `$${value.toLocaleString()} (${props.payload.count} staff)`,
                  'Avg Salary',
                ]}
              />
              <Bar dataKey="avgSalary" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card chart-card-wide">
          <h3>Performance Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ratingBuckets}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value.toLocaleString()} employees`, 'Count']} />
              <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}