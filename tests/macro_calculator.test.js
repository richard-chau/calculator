const CalculatorLogic = require('../core_logic');

describe('Macro Calculator Logic', () => {
    test('calculates macros correctly for maintenance', () => {
        // 25 male, 5'10", 160lbs, sedentary
        const res = CalculatorLogic.calculateMacro(25, 'm', 5, 10, 160, 'sedentary', 'maintain');
        
        // BMR: (10 * 72.57) + (6.25 * 177.8) - (5 * 25) + 5 = 725.7 + 1111.25 - 125 + 5 = 1716.9972
        expect(res.bmr).toBeCloseTo(1717.0, 1);
        
        // Maintenance: 1717.0 * 1.2 = 2060.4
        expect(res.maintenance).toBeCloseTo(2060.4, 1);
        expect(res.calories).toBeCloseTo(2060.4, 1);
        
        // Protein: 2060.4 * 0.30 / 4 = 154.53
        expect(res.protein).toBeCloseTo(154.5, 1);
    });

    test('calculates macros correctly for weight loss', () => {
        const res = CalculatorLogic.calculateMacro(25, 'm', 5, 10, 160, 'sedentary', 'loss');
        // Target: 2060.4 - 500 = 1560.4
        expect(res.calories).toBeCloseTo(1560.4, 1);
    });
});
