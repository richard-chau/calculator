const CalculatorLogic = require('../core_logic');

describe('Compound Interest Calculator Logic', () => {
    test('calculates basic compounding correctly', () => {
        // 10000 at 5% for 10 years, compounded annually, no contributions
        const res = CalculatorLogic.calculateCompoundInterest(10000, 10, 5, 0, 1, 1);
        expect(res.totalValue).toBeCloseTo(16288.95, 0);
        expect(res.totalInterest).toBeCloseTo(6288.95, 0);
    });

    test('calculates compounding with monthly contributions', () => {
        // 10000 at 5% for 10 years, monthly compounding, 100/mo contribution
        const res = CalculatorLogic.calculateCompoundInterest(10000, 10, 5, 100, 12, 12);
        // Formula for principal part: 10000 * (1 + 0.05/12)^(120) = 16470.09
        // Formula for annuity part: 100 * ((1 + 0.05/12)^(120) - 1) / (0.05/12) = 15528.23
        // Total = 31998.32
        expect(res.totalValue).toBeCloseTo(31998.32, 0);
    });
});
