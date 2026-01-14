const CalculatorLogic = require('../core_logic');

describe('Annuity Payout Calculator Logic', () => {
    test('Fix Length: $500,000 at 6% for 10 years monthly', () => {
        // principal, rate, yearsOrPayout, frequency, type
        const res = CalculatorLogic.calculateAnnuityPayout(500000, 6, 10, 12, 'fixlength');
        
        // Expected from calculator.net: $5,511.20
        expect(res.payout).toBeCloseTo(5511.20, 1);
        expect(res.totalPaid).toBeCloseTo(661344.16, 1);
        expect(res.totalInterest).toBeCloseTo(161344.16, 1);
    });

    test('Fix Payment: $500,000 at 6% with $5,000 monthly', () => {
        const res = CalculatorLogic.calculateAnnuityPayout(500000, 6, 5000, 12, 'fixpayment');
        
        // Expected from calculator.net: 11.5 years (approx)
        // Let's calculate exactly: n = -ln(1 - 0.00486755 * 500000 / 5000) / ln(1.00486755)
        // r*PV/P = 0.00486755 * 100 = 0.486755
        // n = -ln(1 - 0.486755) / ln(1.00486755) = -ln(0.513245) / 0.00485576 = 0.66700 / 0.00485576 = 137.36 months
        // years = 137.36 / 12 = 11.446
        expect(res.years).toBeCloseTo(11.45, 1);
    });

    test('Zero interest rate', () => {
        const res = CalculatorLogic.calculateAnnuityPayout(120000, 0, 10, 12, 'fixlength');
        expect(res.payout).toBe(1000);
        expect(res.totalPaid).toBe(120000);
        expect(res.totalInterest).toBe(0);
    });
});
