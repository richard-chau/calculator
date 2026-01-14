const CalculatorLogic = require('../core_logic');

describe('Annuity Calculator Logic', () => {
    test('Monthly deposit for 10 years at 6%', () => {
        // principal, pmt, years, rate, compounding, timing
        const res = CalculatorLogic.calculateAnnuity(0, 1000, 10, 6, 12, 'end');
        // FV = 1000 * ((1 + 0.005)^120 - 1) / 0.005 = 163879.35
        expect(res.futureValue).toBeCloseTo(163879.35, 1);
        expect(res.totalPrincipal).toBe(120000);
        expect(res.totalInterest).toBeCloseTo(43879.35, 1);
    });

    test('Beginning of period timing', () => {
        const res = CalculatorLogic.calculateAnnuity(0, 1000, 10, 6, 12, 'begin');
        // FV = 163879.35 * (1 + 0.005) = 164698.74
        expect(res.futureValue).toBeCloseTo(164698.74, 1);
    });

    test('Annuity with starting principal', () => {
        const res = CalculatorLogic.calculateAnnuity(10000, 0, 10, 6, 12, 'end');
        // FV = 10000 * (1 + 0.005)^120 = 18193.97
        expect(res.futureValue).toBeCloseTo(18193.97, 1);
    });
});
