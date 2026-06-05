/**
 * Demo data seed (runs once on first load).
 */
Object.assign(ST, {
  seed() {
    if (ST.get('seeded')) return;

    ST.set('perks', ST.defaultPerks());
    ST.set('conditions', ST.defaultConditions());
    ST.set('counter', 5);
    ST.set('leaves', [
      { id: 'L001', empId: 'E001', empName: 'Rahul Sharma', level: 'junior', from: '2025-05-20', to: '2025-05-21', reason: 'Personal work', status: 'pending', applied: '2025-05-18' },
      { id: 'L002', empId: 'E002', empName: 'Priya Mehta', level: 'senior', from: '2025-05-22', to: '2025-05-22', reason: 'Medical checkup', status: 'approved', applied: '2025-05-17' },
      { id: 'L003', empId: 'E003', empName: 'Amit Verma', level: 'intern', from: '2025-05-25', to: '2025-05-26', reason: 'Family function', status: 'rejected', applied: '2025-05-16' },
      { id: 'L004', empId: 'E004', empName: 'Sneha Patil', level: 'junior', from: '2025-05-28', to: '2025-05-29', reason: 'Travel', status: 'pending', applied: '2025-05-18' },
    ]);
    ST.set('employees', [
      {
        id: 'E001', name: 'Rahul Sharma', email: 'rahul@sales.com', phone: '9876543210',
        department: 'Sales', role: 'Sales Executive', level: 'junior',
        joining: '2023-11-01', password: 'emp123', salary: 38000,
        points: 820, totalSales: 45, leavesUsed: 1,
        weeklyLogs: [
          { date: '2025-05-05', sales: 6, leads: 12, converted: 4, target: 5, points: 138 },
          { date: '2025-05-12', sales: 4, leads: 8, converted: 2, target: 5, points: 70 },
          { date: '2025-05-19', sales: 8, leads: 15, converted: 6, target: 5, points: 188 },
        ],
        leaveHistory: [], salaryHistory: [{ date: '2024-11-01', from: 35000, to: 38000, pct: 10 }],
      },
      {
        id: 'E002', name: 'Priya Mehta', email: 'priya@sales.com', phone: '9123456780',
        department: 'Business Dev', role: 'Business Development Executive', level: 'senior',
        joining: '2022-03-15', password: 'emp123', salary: 72000,
        points: 2780, totalSales: 210, leavesUsed: 0,
        weeklyLogs: [
          { date: '2025-05-05', sales: 12, leads: 20, converted: 10, target: 10, points: 302 },
          { date: '2025-05-12', sales: 10, leads: 18, converted: 8, target: 10, points: 254 },
          { date: '2025-05-19', sales: 14, leads: 22, converted: 12, target: 10, points: 341 },
        ],
        leaveHistory: [],
        salaryHistory: [
          { date: '2023-03-15', from: 55000, to: 60500, pct: 10 },
          { date: '2024-03-15', from: 60500, to: 72600, pct: 20 },
        ],
      },
      {
        id: 'E003', name: 'Amit Verma', email: 'amit@sales.com', phone: '9988776655',
        department: 'Sales', role: 'Sales Manager', level: 'intern',
        joining: '2024-12-10', password: 'emp123', salary: 18000,
        points: 210, totalSales: 18, leavesUsed: 1,
        weeklyLogs: [
          { date: '2025-05-05', sales: 3, leads: 6, converted: 2, target: 5, points: 52 },
          { date: '2025-05-12', sales: 2, leads: 4, converted: 1, target: 5, points: 33 },
        ],
        leaveHistory: [], salaryHistory: [],
      },
      {
        id: 'E004', name: 'Sneha Patil', email: 'sneha@sales.com', phone: '9765432100',
        department: 'Sales', role: 'Sales Executive', level: 'junior',
        joining: '2023-07-20', password: 'emp123', salary: 41000,
        points: 1340, totalSales: 98, leavesUsed: 2,
        weeklyLogs: [
          { date: '2025-05-05', sales: 9, leads: 14, converted: 7, target: 8, points: 258 },
          { date: '2025-05-12', sales: 7, leads: 11, converted: 5, target: 8, points: 188 },
          { date: '2025-05-19', sales: 11, leads: 16, converted: 9, target: 8, points: 313 },
        ],
        leaveHistory: [], salaryHistory: [{ date: '2024-07-20', from: 37000, to: 41000, pct: 10 }],
      },
    ]);
    ST.set('seeded', true);
  },
});

ST.seed();
