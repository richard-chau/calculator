const CalculatorLogic = require('../core_logic');

describe('BAC Calculator Logic', () => {
    test('calculates BAC for male', () => {
        // 160 lbs male, 28g alcohol (~2 drinks), 1 hour later
        const bac = CalculatorLogic.calculateBAC('m', 160, 28, 1);
        expect(bac).toBeCloseTo(0.0417, 4);
    });

    test('calculates BAC for female', () => {
        // 130 lbs female, 14g alcohol (~1 drink), 1 hour later
        const bac = CalculatorLogic.calculateBAC('f', 130, 14, 1);
        expect(bac).toBeCloseTo(0.028, 3);
    });

    test('reaches 0 over time', () => {
        const bac = CalculatorLogic.calculateBAC('m', 160, 14, 10);
        expect(bac).toBe(0);
    });
});
