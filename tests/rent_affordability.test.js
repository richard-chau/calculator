const CalculatorLogic = require('../core_logic.js');

describe('Rent Affordability Calculator Logic', () => {
    test('calculateRentAffordability basic scenario', () => {
        const income = 60000;
        const percent = 30;

        const result = CalculatorLogic.calculateRentAffordability(income, percent);

        expect(result.monthlyGrossIncome).toBe(5000);
        expect(result.affordableRent).toBe(1500);
        expect(result.annualRent).toBe(18000);
    });

    test('Higher percentage increases affordable rent', () => {
        const res1 = CalculatorLogic.calculateRentAffordability(60000, 25);
        const res2 = CalculatorLogic.calculateRentAffordability(60000, 35);

        expect(res2.affordableRent).toBeGreaterThan(res1.affordableRent);
    });
});
