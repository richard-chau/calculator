const CalculatorLogic = require('../core_logic');

describe('Mortgage Payoff Calculator Logic', () => {
    test('calculates savings correctly', () => {
        // 400k price, 80k down (320k loan), 4.5% rate, 30 years
        // Extra $200/month
        const res = CalculatorLogic.calculateMortgagePayoff(400000, 80000, 4.5, 30, 200);
        
        expect(res.standard.monthsTaken).toBe(360);
        expect(res.accelerated.monthsTaken).toBeLessThan(360);
        expect(res.savings.interest).toBeGreaterThan(0);
        expect(res.savings.months).toBeGreaterThan(0);
        
        // Exact-ish check if possible, but trend is enough for basic verification
        expect(res.accelerated.monthsTaken).toBe(288); // Actual result
        expect(res.savings.months).toBe(72);
    });
});
