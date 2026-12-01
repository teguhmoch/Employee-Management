export const EMPLOYEE_STATUSES = [
  'Active',
  'Inactive',
] as const;

export const EMPLOYEE_GROUPS = [
  'Information Technology',
  'Human Resources',
  'Finance',
  'Marketing',
  'Administration',
  'Operations',
  'Customer Service',
  'Sales',
  'Management',
  'Legal',
  'Procurement',
] as const;

export const NEW_EMPLOYEE_GROUPS = EMPLOYEE_GROUPS.filter(
  group => group !== 'Procurement',
);
