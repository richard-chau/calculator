const CalculatorLogic = require('../core_logic');

describe('Body Type Calculator Logic', () => {
    test('Hourglass: 36, 26, 34, 36', () => {
        const res = CalculatorLogic.calculateBodyType(36, 26, 34, 36);
        expect(res.bodyType).toBe("Hourglass");
    });

    test('Rectangle: 32, 28, 34, 32', () => {
        const res = CalculatorLogic.calculateBodyType(32, 28, 34, 32);
        expect(res.bodyType).toBe("Rectangle");
    });

    test('Triangle: 32, 28, 32, 36', () => {
        const res = CalculatorLogic.calculateBodyType(32, 28, 32, 36);
        // hip - bust = 4 (>= 3.6)
        // hip - waist = 8 (< 9)
        // highHip / waist = 32 / 28 = 1.14 (< 1.193)
        expect(res.bodyType).toBe("Triangle");
    });

    test('Inverted Triangle: 36, 28, 34, 32', () => {
        const res = CalculatorLogic.calculateBodyType(36, 28, 34, 32);
        // bust - hip = 4 (>= 3.6)
        // bust - waist = 8 (< 9)
        expect(res.bodyType).toBe("Inverted Triangle");
    });
});
