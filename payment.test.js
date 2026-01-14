const CalculatorLogic = require('./core_logic');

describe('Payment Calculator Logic', () => {
    test('calculates monthly payment correctly', () => {
        const res = CalculatorLogic.calculatePayment('payment', 10000, 5, 6, 0);
        expect(res.payment).toBeCloseTo(193.33, 2);
        expect(res.total).toBeCloseTo(11599.68, 1);
        expect(res.interest).toBeCloseTo(1599.68, 1);
    });

    test('calculates loan amount correctly', () => {
        const res = CalculatorLogic.calculatePayment('amount', 0, 5, 6, 193.33);
        expect(res.amount).toBeCloseTo(10000.0, 0);
    });

    test('calculates loan term correctly', () => {
        const res = CalculatorLogic.calculatePayment('term', 10000, 0, 6, 193.33);
        expect(res.term).toBeCloseTo(5.0, 1);
    });
});
