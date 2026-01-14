const CalculatorLogic = require('../core_logic');

describe('Credit Card Calculator Logic', () => {
    test('Payoff with fixed payment', () => {
        // balance, rate, goal, value
        const res = CalculatorLogic.calculateCreditCard(5000, 18, 'payment', 200);
        
        // n = -log(1 - (5000 * 0.015) / 200) / log(1.015)
        // n = -log(1 - 75/200) / log(1.015) = -log(0.625) / log(1.015) = 0.470 / 0.01488 = 31.57
        expect(res.months).toBeCloseTo(31.57, 1);
        expect(res.totalPaid).toBeCloseTo(6314, 0);
    });

    test('Payoff in fixed time', () => {
        // balance, rate, goal, value
        const res = CalculatorLogic.calculateCreditCard(5000, 18, 'time', 12);
        
        // pmt = 5000 * (0.015 * (1.015)^12) / ((1.015)^12 - 1) = 458.40
        expect(res.payment).toBeCloseTo(458.40, 1);
    });

    test('Too low payment error', () => {
        const res = CalculatorLogic.calculateCreditCard(5000, 18, 'payment', 70);
        expect(res.error).toBeDefined();
    });
});
