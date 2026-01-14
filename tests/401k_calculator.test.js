const CalculatorLogic = require('../core_logic');

describe('401k Calculator Logic', () => {
    test('Basic 401k calculation', () => {
        // currentAge, retireAge, currentBalance, annualSalary, salaryIncrease, contributionRate, employerMatch, employerMatchLimit, expectedReturn
        const res = CalculatorLogic.calculate401k(30, 65, 50000, 75000, 3, 10, 50, 6, 7);
        
        expect(res.finalBalance).toBeGreaterThan(50000);
        expect(res.totalContributions).toBeGreaterThan(0);
        expect(res.yearlyData.length).toBe(35);
        expect(res.finalBalance).toBeCloseTo(2644881.5, -1); 
    });

    test('Zero contribution 401k', () => {
        const res = CalculatorLogic.calculate401k(30, 40, 10000, 50000, 0, 0, 0, 0, 7);
        // 10000 * (1 + 0.07/12)^120 = 20096.6
        expect(res.finalBalance).toBeCloseTo(20096.6, 0);
    });
});
