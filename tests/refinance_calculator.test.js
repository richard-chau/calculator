const CalculatorLogic = require('../core_logic.js');

describe('Refinance Calculator Logic', () => {
    test('calculateRefinance basic scenario', () => {
        const balance = 300000;
        const curRate = 6.5;
        const remTerm = 25;
        const newRate = 4.5;
        const newTerm = 30;
        const costs = 6000;

        const result = CalculatorLogic.calculateRefinance(balance, curRate, remTerm, newRate, newTerm, costs);

        expect(result.monthlySavings).toBeGreaterThan(0);
        expect(result.totalInterestSavings).toBeGreaterThan(0);
        expect(result.breakEvenMonths).toBeLessThan(100);
    });

    test('Refinance with same rate has zero savings', () => {
        const result = CalculatorLogic.calculateRefinance(300000, 5.0, 30, 5.0, 30, 5000);
        expect(result.monthlySavings).toBeCloseTo(0);
        expect(result.breakEvenMonths).toBe(Infinity);
    });
});
