const CalculatorLogic = require('../core_logic');

describe('Army Body Fat Calculator Logic', () => {
    test('Male, 21, 165 lbs, 36" waist', () => {
        const res = CalculatorLogic.calculateArmyBodyFat('m', 21, 165, 36);
        expect(res.bodyFat).toBe(25);
        expect(res.standard).toBe(22);
        expect(res.compliant).toBe(false);
    });

    test('Male, 21, 165 lbs, 30" waist', () => {
        const res = CalculatorLogic.calculateArmyBodyFat('m', 21, 165, 30);
        expect(res.bodyFat).toBe(13);
        expect(res.standard).toBe(22);
        expect(res.compliant).toBe(true);
    });

    test('Female, 21, 140 lbs, 30" waist', () => {
        const res = CalculatorLogic.calculateArmyBodyFat('f', 21, 140, 30);
        expect(res.bodyFat).toBe(27);
        expect(res.standard).toBe(32);
        expect(res.compliant).toBe(true);
    });

    test('Female, 21, 140 lbs, 36" waist', () => {
        const res = CalculatorLogic.calculateArmyBodyFat('f', 21, 140, 36);
        expect(res.bodyFat).toBe(34);
        expect(res.standard).toBe(32);
        expect(res.compliant).toBe(false);
    });
});
