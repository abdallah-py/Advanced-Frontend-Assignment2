export default function EmployeeRow({ employee, isSelected, onToggleSelect }) {
  const annualBonus = Math.round(employee.salary * (employee.rating / 50));

  return (
    <div className={`grid-row ${isSelected ? 'selected' : ''}`}>
      <div>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(employee.id)}
          aria-label={`Select ${employee.name}`}
        />
      </div>
      <div>{employee.id}</div>
      <div>{employee.name}</div>
      <div>{employee.department}</div>
      <div>{employee.role}</div>
      <div>{employee.location}</div>
      <div>${employee.salary.toLocaleString()}</div>
      <div>${annualBonus.toLocaleString()}</div>
      <div>{employee.rating}</div>
      <div>
        <span className={`badge badge-${employee.status.toLowerCase().replace(' ', '-')}`}>
          {employee.status}
        </span>
      </div>
    </div>
  );
}