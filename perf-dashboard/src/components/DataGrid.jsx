import { useCallback, useMemo } from 'react';
import { FixedSizeList as List } from 'react-window';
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
  // O(1) lookup instead of scanning the array with .includes() for every row
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const Row = useCallback(
    ({ index, style }) => {
      const emp = rows[index];
      return (
        <EmployeeRow
          style={style}
          employee={emp}
          isSelected={selectedSet.has(emp.id)}
          onToggleSelect={onToggleSelect}
        />
      );
    },
    [rows, selectedSet, onToggleSelect]
  );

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

      <List
        height={528}
        itemCount={rows.length}
        itemSize={44}
        width="100%"
      >
        {Row}
      </List>
    </div>
  );
}