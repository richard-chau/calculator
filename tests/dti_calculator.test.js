const CalculatorLogic = require('../core_logic.js');

describe('DTI Calculator Logic', () => {
    test('calculateDTI basic scenario', () => {
        const income = 120000; // 10000/mo
        const housing = 2000;
        const car = 400;
        const student = 200;
        const credit = 100;
        const other = 300;

        const result = CalculatorLogic.calculateDTI(income, housing, car, student, credit, other);

        expect(result.frontEndDTI).toBe(20); // 2000/10000 * 100
        expect(result.backEndDTI).toBe(30); // 3000/10000 * 100
        expect(result.totalMonthlyDebt).toBe(3000);
    });

    test('Zero income returns error', () => {
        const result = CalculatorLogic.calculateDTI(0, 2000, 400, 200, 100, 0);
        expect(result).toHaveProperty('error');
    });
});
