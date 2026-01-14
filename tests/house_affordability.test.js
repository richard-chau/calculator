const CalculatorLogic = require('../core_logic.js');

describe('House Affordability Calculator Logic', () => {
    test('calculateHouseAffordability basic scenario', () => {
        const income = 100000;
        const down = 20000;
        const debts = 500;
        const rate = 6.5;
        const term = 30;
        const tax = 3000;
        const insurance = 1200;

        const result = CalculatorLogic.calculateHouseAffordability(income, down, debts, rate, term, tax, insurance);

        expect(result).toHaveProperty('affordablePrice');
        expect(result).toHaveProperty('maxMonthlyPI');
        expect(result.affordablePrice).toBeGreaterThan(down);
    });

    test('Higher income increases affordability', () => {
        const income1 = 50000;
        const income2 = 100000;
        const down = 20000;
        const debts = 500;
        const rate = 6.5;
        const term = 30;
        const tax = 3000;
        const insurance = 1200;

        const res1 = CalculatorLogic.calculateHouseAffordability(income1, down, debts, rate, term, tax, insurance);
        const res2 = CalculatorLogic.calculateHouseAffordability(income2, down, debts, rate, term, tax, insurance);

        expect(res2.affordablePrice).toBeGreaterThan(res1.affordablePrice);
    });
});
