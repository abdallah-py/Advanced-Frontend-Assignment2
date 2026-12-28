const FIRST_NAMES = [
  'Aiden', 'Maya', 'Liam', 'Sophia', 'Noah', 'Amara', 'Ethan', 'Zara',
  'Lucas', 'Nadia', 'Omar', 'Chloe', 'Daniel', 'Hana', 'Tariq', 'Elena',
  'Arman', 'Amina', 'Timur', 'Leila', 'Aigerim', 'Nurlan', 'Dias', 'Madina',
  'Mateo', 'Priya', 'Arjun', 'Fatima', 'Yusuf', 'Hannah', 'Benjamin', 'Grace',
  'Samuel', 'Layla', 'Karim', 'Sofia', 'Leo', 'Iris', 'Victor', 'Clara',
  'Adil', 'Kamila', 'Rami', 'Nora', 'David',
];

const LAST_NAMES = [
  'Smith', 'Khan', 'Garcia', 'Kim', 'Patel', 'Alvarez', 'Brown', 'Hassan',
  'Lee', 'Wilson', 'Nurlan', 'Chen', 'Taylor', 'Okafor', 'Martin', 'Sato',
  'Ivanov', 'Miller', 'Yusuf', 'Park', 'Akhmetov', 'Suleimenov', 'Nurgaliev',
  'Kassimova', 'Bekturov', 'Nguyen', 'Silva', 'Rossi', 'Muller', 'Dubois',
  'Kowalski', 'Haddad', 'Farooq', 'Wright', 'Lopez', 'Walker', 'Allen',
  'Scott', 'Green', 'Adams', 'Baker', 'Torres', 'Flores', 'Rivera', 'Perez',
];

// Realistic headcount weights (out of 100) and base salary ranges per department
const DEPARTMENTS = [
  { name: 'Engineering', weight: 32, minSalary: 78000, maxSalary: 165000 },
  { name: 'Sales',       weight: 22, minSalary: 52000, maxSalary: 128000 },
  { name: 'Operations',  weight: 16, minSalary: 44000, maxSalary: 95000 },
  { name: 'Marketing',   weight: 12, minSalary: 48000, maxSalary: 108000 },
  { name: 'Finance',     weight: 10, minSalary: 62000, maxSalary: 132000 },
  { name: 'HR',          weight: 8,  minSalary: 42000, maxSalary: 88000 },
];

const ROLES = {
  Engineering: ['Frontend Developer', 'Backend Engineer', 'QA Engineer', 'DevOps Engineer', 'Tech Lead'],
  Sales:       ['Account Executive', 'Sales Rep', 'Business Developer', 'Sales Manager'],
  Marketing:   ['Content Strategist', 'SEO Specialist', 'Brand Manager', 'Growth Analyst'],
  Finance:     ['Financial Analyst', 'Accountant', 'Auditor', 'Payroll Specialist'],
  Operations:  ['Operations Analyst', 'Logistics Lead', 'Project Coordinator', 'Ops Manager'],
  HR:          ['Recruiter', 'HR Generalist', 'Talent Partner', 'People Ops Lead'],
};

// Location weights + cost-of-living salary multipliers
const LOCATIONS = [
  { name: 'Astana',    weight: 22, multiplier: 0.78 },
  { name: 'Almaty',    weight: 20, multiplier: 0.84 },
  { name: 'London',    weight: 14, multiplier: 1.22 },
  { name: 'Berlin',    weight: 12, multiplier: 1.05 },
  { name: 'Dubai',     weight: 12, multiplier: 1.15 },
  { name: 'Toronto',   weight: 10, multiplier: 1.12 },
  { name: 'Singapore', weight: 10, multiplier: 1.25 },
];

const STATUSES = [
  { name: 'Active',   weight: 64 },
  { name: 'Remote',   weight: 24 },
  { name: 'On Leave', weight: 12 },
];

function seededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pickWeighted(items, rand) {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let r = rand() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

// Averages two random rolls to cluster ratings naturally around 3.6–4.3
function generateRating(rand) {
  const bell = (rand() + rand()) / 2;
  const rating = 2.4 + bell * 2.6;
  return Math.min(5.0, Math.max(2.5, Math.round(rating * 10) / 10));
}

export function generateEmployees(count = 3000) {
  const rand = seededRandom(42);
  const employees = [];

  for (let i = 1; i <= count; i++) {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const dept = pickWeighted(DEPARTMENTS, rand);
    const loc = pickWeighted(LOCATIONS, rand);
    const status = pickWeighted(STATUSES, rand).name;
    const deptRoles = ROLES[dept.name];
    const role = deptRoles[Math.floor(rand() * deptRoles.length)];

    const baseSalary = dept.minSalary + rand() * (dept.maxSalary - dept.minSalary);
    const salary = Math.round((baseSalary * loc.multiplier) / 500) * 500;
    const rating = generateRating(rand);

    employees.push({
      id: i,
      name: `${first} ${last}`,
      department: dept.name,
      role,
      location: loc.name,
      salary,
      rating,
      status,
    });
  }

  return employees;
}

export const EMPLOYEES = generateEmployees(3000);