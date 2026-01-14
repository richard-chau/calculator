const CalculatorLogic = require('../core_logic');

describe('Z-score Calculator Logic', () => {
    test('110, mean 100, stdDev 15 = 0.6667', () => {
        expect(CalculatorLogic.calculateZScore(110, 100, 15)).toBeCloseTo(0.6667, 4);
    });

    test('85, mean 100, stdDev 15 = -1', () => {
        expect(CalculatorLogic.calculateZScore(85, 100, 15)).toBe(-1);
    });

    test('stdDev 0 returns null', () => {
        expect(CalculatorLogic.calculateZScore(110, 100, 0)).toBe(null);
    });
});
