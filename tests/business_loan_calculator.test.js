const CalculatorLogic = require('../core_logic');

describe('Business Loan Calculator Logic', () => {
    test('Basic Business Loan calculation', () => {
        // amount, rate, years, months, paybackFreq, compoundFreq, originationFeePct, docFee, otherFees
        const res = CalculatorLogic.calculateBusinessLoan(100000, 10, 5, 0, 12, 12, 0, 0, 0);
        
        // standard loan: 100k, 10%, 5yr, monthly
        // payment = 100000 * (0.00833 * (1.00833)^60) / ((1.00833)^60 - 1) = 2124.70
        expect(res.periodicPayment).toBeCloseTo(2124.70, 0);
        expect(res.apr).toBeCloseTo(10, 1);
    });

    test('Business Loan with fees and APR', () => {
        // 100k, 10%, 5yr, monthly, 2% origination fee, 500 doc fee
        const res = CalculatorLogic.calculateBusinessLoan(100000, 10, 5, 0, 12, 12, 2, 500, 0);
        
        expect(res.periodicPayment).toBeCloseTo(2124.70, 0);
        expect(res.totalFees).toBe(2500); // 2000 + 500
        // APR should be higher than 10% because of fees
        expect(res.apr).toBeGreaterThan(10);
        // Approximately 11.1%
        expect(res.apr).toBeCloseTo(11.15, 0);
    });
});
