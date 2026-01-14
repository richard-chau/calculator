const CalculatorLogic = require('./core_logic');

describe('Retirement Calculator Logic', () => {
    test('calculates retirement savings correctly', () => {
        // Age 30 to 65, 0 initial, 1000/month, 7% return, 3% inflation, 4000/month expense
        const res = CalculatorLogic.calculateRetirement(30, 65, 0, 1000, 7, 3, 4000);
        expect(res.totalAtRetirement).toBeGreaterThan(1600000);
        expect(res.futureMonthlyExpense).toBeGreaterThan(11000); // 4000 * (1.0025)^420
        expect(res.yearsLasted).toBeGreaterThan(15);
    });
});
