const CalculatorLogic = require('./core_logic');

describe('Grade Calculator Logic', () => {
    test('calculates weighted grade correctly', () => {
        const grades = [
            { score: 90, weight: 50 },
            { score: 80, weight: 50 }
        ];
        const res = CalculatorLogic.calculateGrade(grades);
        expect(res.average).toBe(85);
        expect(res.totalWeight).toBe(100);
    });

    test('calculates complex weighted grade correctly', () => {
        const grades = [
            { score: 100, weight: 20 },
            { score: 50, weight: 80 }
        ];
        const res = CalculatorLogic.calculateGrade(grades);
        expect(res.average).toBe(60);
    });
});
