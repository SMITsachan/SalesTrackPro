/**
 * Default perks and level-up conditions.
 */
Object.assign(ST, {
  defaultPerks() {
    return {
      intern: { leaves: 1, hikePercent: 5, bonus: 'None', insurance: 'Basic', wfh: false },
      junior: { leaves: 2, hikePercent: 10, bonus: 'Quarterly', insurance: 'Standard', wfh: false },
      senior: { leaves: 4, hikePercent: 20, bonus: 'Monthly', insurance: 'Premium', wfh: true },
    };
  },

  defaultConditions() {
    return {
      intern_to_junior: { months: 6, points: 500, sales: 30 },
      junior_to_senior: { months: 18, points: 2000, sales: 150 },
    };
  },
});
