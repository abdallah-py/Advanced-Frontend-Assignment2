import { memo } from 'react';

function EmployeeRow({ employee, isSelected, onToggleSelect, style }) {
  const annualBonus = Math.round(employee.salary * (employee.rating / 50));

  return (
    <div style={style} className={`grid-row ${isSelected ? 'selected' : ''}`}>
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

export default memo(EmployeeRow);