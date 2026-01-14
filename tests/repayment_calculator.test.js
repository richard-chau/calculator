const CalculatorLogic = require('../core_logic');

describe('Repayment Calculator Logic', () => {
    test('calculates monthly payment correctly', () => {
        // Amount: 10000, Rate: 5%, Term: 5 years
        const res = CalculatorLogic.calculatePayment('payment', 10000, 5, 5, null);
        // Formula: P * (r(1+r)^n) / ((1+r)^n - 1)
        // r = 0.05 / 12 = 0.0041666667
        // n = 5 * 12 = 60
        // P = 10000
        // Payment = 188.71
        expect(res.payment).toBeCloseTo(188.71, 2);
        expect(res.total).toBeCloseTo(11322.74, 2);
        expect(res.interest).toBeCloseTo(1322.74, 2);
    });

    test('calculates loan term correctly', () => {
        // Amount: 10000, Rate: 5%, Payment: 188.71
        const res = CalculatorLogic.calculatePayment('term', 10000, null, 5, 188.71);
        expect(res.term).toBeCloseTo(5, 1);
    });

    test('handles zero interest rate', () => {
        const res = CalculatorLogic.calculatePayment('payment', 10000, 5, 0, null);
        expect(res.payment).toBe(10000 / 60);
        expect(res.interest).toBe(0);
    });

    test('returns error for too low payment', () => {
        // Interest on 10000 at 5% is 10000 * 0.05 / 12 = 41.67
        const res = CalculatorLogic.calculatePayment('term', 10000, null, 5, 40);
        expect(res.error).toBeDefined();
    });
});
