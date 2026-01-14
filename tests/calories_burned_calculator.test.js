const CalculatorLogic = require('../core_logic');

describe('Calories Burned Calculator Logic', () => {
    test('Basic Calories Burned calculation', () => {
        // weightKg, durationMinutes, met
        const res = CalculatorLogic.calculateCaloriesBurned(70, 60, 10);
        
        // 10 * 70 * (60/60) = 700
        expect(res.calories).toBe(700);
    });

    test('Moderate walking calculation', () => {
        // 160 lbs = 72.57 kg, 30 min, 3.5 MET
        const weightKg = 160 * 0.453592;
        const res = CalculatorLogic.calculateCaloriesBurned(weightKg, 30, 3.5);
        
        // 3.5 * 72.57 * 0.5 = 126.99
        expect(res.calories).toBeCloseTo(127, 0);
    });
});
