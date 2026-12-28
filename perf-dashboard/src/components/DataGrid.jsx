import EmployeeRow from './EmployeeRow';

export default function DataGrid({ rows, selectedIds, onToggleSelect }) {
  return (
    <div className="grid-wrapper">
      <div className="grid-row grid-header">
        <div></div><div>ID</div><div>Name</div><div>Department</div><div>Role</div>
        <div>Location</div><div>Salary</div><div>Bonus</div><div>Rating</div><div>Status</div>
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