import EmployeeRow from './EmployeeRow';

const COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'department', label: 'Department' },
  { key: 'role', label: 'Role' },
  { key: 'location', label: 'Location' },
  { key: 'salary', label: 'Salary' },
  { key: 'bonus', label: 'Bonus' },
  { key: 'rating', label: 'Rating' },
  { key: 'status', label: 'Status' },
];

export default function DataGrid({
  rows,
  selectedIds,
  onToggleSelect,
  sortBy,
  sortDir,
  onSort,
}) {
  return (
    <div className="grid-wrapper">
      <div className="grid-row grid-header">
        <div></div>
        {COLUMNS.map((col) => {
          const isActive = sortBy === col.key;
          const arrow = isActive ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ' ⇅';
          return (
            <button
              key={col.key}
              type="button"
              className={`sort-header ${isActive ? 'active' : ''}`}
              onClick={() => onSort(col.key)}
            >
              <span>{col.label}</span>
              <span className="sort-icon">{arrow}</span>
            </button>
          );
        })}
      </div>

      {rows.map((emp) => (
        <EmployeeRow
          key={emp.id}
          employee={emp}
          isSelected={selectedIds.includes(emp.id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
}