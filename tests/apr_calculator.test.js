const CalculatorLogic = require('../core_logic.js');

describe('APR Calculator Logic', () => {
    test('calculateAPR basic scenario', () => {
        const amount = 300000;
        const rate = 6.5;
        const term = 30;
        const fees = 5000;

        const result = CalculatorLogic.calculateAPR(amount, rate, term, fees);

        expect(result.monthlyPayment).toBeGreaterThan(0);
        expect(result.apr).toBeGreaterThan(rate); // APR should be higher than interest rate due to fees
    });

    test('APR with zero fees equals interest rate', () => {
        const result = CalculatorLogic.calculateAPR(100000, 5.0, 30, 0);
        expect(result.apr).toBeCloseTo(5.0, 1);
    });
});
