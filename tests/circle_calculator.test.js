const CalculatorLogic = require('../core_logic');

describe('Circle Calculator Logic', () => {
    test('calculates from radius', () => {
        const res = CalculatorLogic.calculateCircle(10, 'radius');
        expect(res.diameter).toBe(20);
        expect(res.circumference).toBeCloseTo(62.832, 3);
        expect(res.area).toBeCloseTo(314.159, 3);
    });

    test('calculates from diameter', () => {
        const res = CalculatorLogic.calculateCircle(20, 'diameter');
        expect(res.radius).toBe(10);
    });

    test('calculates from circumference', () => {
        const res = CalculatorLogic.calculateCircle(62.8318, 'circumference');
        expect(res.radius).toBeCloseTo(10, 4);
    });

    test('calculates from area', () => {
        const res = CalculatorLogic.calculateCircle(314.1593, 'area');
        expect(res.radius).toBeCloseTo(10, 4);
    });
});
