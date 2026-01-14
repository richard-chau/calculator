const CalculatorLogic = require('../core_logic');

describe('Auto Lease Calculator Logic', () => {
    test('Standard lease: $30k, $2k down, 36mo, 0.0025 MF, $18k residual, 7% tax', () => {
        const res = CalculatorLogic.calculateAutoLease(30000, 2000, 0, 7, 36, 0.0025, 18000);
        
        // Cap Cost = 28000
        // Monthly Dep = (28000 - 18000) / 36 = 277.78
        // Monthly Fin = (28000 + 18000) * 0.0025 = 46000 * 0.0025 = 115
        // Base = 277.78 + 115 = 392.78
        // Total = 392.78 * 1.07 = 420.27
        
        expect(res.monthlyDepreciation).toBeCloseTo(277.78, 1);
        expect(res.monthlyFinance).toBeCloseTo(115, 1);
        expect(res.basePayment).toBeCloseTo(392.78, 1);
        expect(res.totalMonthly).toBeCloseTo(420.27, 1);
    });
});
