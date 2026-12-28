const FIRST_NAMES = [
  'Aiden', 'Maya', 'Liam', 'Sophia', 'Noah', 'Amara', 'Ethan', 'Zara',
  'Lucas', 'Nadia', 'Omar', 'Chloe', 'Daniel', 'Hana', 'Tariq', 'Elena',
  'Arman', 'Amina', 'Timur', 'Leila',
];

const LAST_NAMES = [
  'Smith', 'Khan', 'Garcia', 'Kim', 'Patel', 'Alvarez', 'Brown', 'Hassan',
  'Lee', 'Wilson', 'Nurlan', 'Chen', 'Taylor', 'Okafor', 'Martin', 'Sato',
  'Ivanov', 'Miller', 'Yusuf', 'Park',
];

const DEPARTMENTS = ['Engineering', 'Sales', 'Marketing', 'Finance', 'Operations', 'HR'];

const ROLES = {
  Engineering: ['Frontend Developer', 'Backend Engineer', 'QA Engineer', 'DevOps Engineer'],
  Sales: ['Account Executive', 'Sales Rep', 'Business Developer', 'Sales Manager'],
  Marketing: ['Content Strategist', 'SEO Specialist', 'Brand Manager', 'Growth Analyst'],
  Finance: ['Financial Analyst', 'Accountant', 'Auditor', 'Payroll Specialist'],
  Operations: ['Operations Analyst', 'Logistics Lead', 'Project Coordinator', 'Ops Manager'],
  HR: ['Recruiter', 'HR Generalist', 'Talent Partner', 'People Ops Lead'],
};

const LOCATIONS = ['Astana', 'Almaty', 'London', 'Berlin', 'Dubai', 'Toronto', 'Singapore'];
const STATUSES = ['Active', 'Active', 'Active', 'Remote', 'On Leave'];

function seededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function generateEmployees(count = 3000) {
  const rand = seededRandom(42);
  const employees = [];

  for (let i = 1; i <= count; i++) {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const department = DEPARTMENTS[Math.floor(rand() * DEPARTMENTS.length)];
    const deptRoles = ROLES[department];
    const role = deptRoles[Math.floor(rand() * deptRoles.length)];
    const location = LOCATIONS[Math.floor(rand() * LOCATIONS.length)];
    const status = STATUSES[Math.floor(rand() * STATUSES.length)];
    const salary = Math.round((45000 + rand() * 115000) / 500) * 500;
    const rating = Math.round((2.5 + rand() * 2.5) * 10) / 10;

    employees.push({
      id: i,
      name: `${first} ${last}`,
      department,
      role,
      location,
      salary,
      rating,
      status,
    });
  }

  return employees;
}

export const EMPLOYEES = generateEmployees(3000);