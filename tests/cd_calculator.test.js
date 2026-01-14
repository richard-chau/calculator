const CalculatorLogic = require('../core_logic');

describe('CD Calculator Logic', () => {
    test('calculates CD maturity amount correctly without tax', () => {
        const p = 10000;
        const r = 4.5;
        const tMonths = 12;
        const freq = 12; // Monthly
        const tax = 0;
        
        const res = CalculatorLogic.calculateCD(p, tMonths, r, freq, tax);
        
        // A = 10000 * (1 + 0.045/12)^(12 * 1) = 10000 * (1.00375)^12
        // A approx 10459.40
        expect(res.total).toBeCloseTo(10459.40, 2);
        expect(res.interest).toBeCloseTo(459.40, 2);
    });

    test('calculates CD maturity amount correctly with tax', () => {
        const p = 10000;
        const r = 4.5;
        const tMonths = 12;
        const freq = 12;
        const tax = 25; // 25% tax on interest
        
        const res = CalculatorLogic.calculateCD(p, tMonths, r, freq, tax);
        
        const interest = 459.398;
        const expectedTax = interest * 0.25; // 114.85
        const netInterest = interest - expectedTax; // 344.55
        
        expect(res.tax).toBeCloseTo(expectedTax, 2);
        expect(res.netInterest).toBeCloseTo(netInterest, 2);
        expect(res.netTotal).toBeCloseTo(10000 + netInterest, 2);
    });
});
