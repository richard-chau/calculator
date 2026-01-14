const CalculatorLogic = require('../core_logic');

describe('Area Calculator Logic', () => {
    test('Rectangle: 10 x 5 = 50', () => {
        expect(CalculatorLogic.calculateArea('rectangle', 10, 5)).toBe(50);
    });

    test('Circle: radius 10 = 100 * PI', () => {
        expect(CalculatorLogic.calculateArea('circle', 10)).toBeCloseTo(314.159, 2);
    });

    test('Triangle: base 10, height 5 = 25', () => {
        expect(CalculatorLogic.calculateArea('triangle', 10, 5)).toBe(25);
    });

    test('Trapezoid: a=10, b=20, h=5 = 75', () => {
        expect(CalculatorLogic.calculateArea('trapezoid', 10, 20, 5)).toBe(75);
    });

    test('Ellipse: a=10, b=5 = 50 * PI', () => {
        expect(CalculatorLogic.calculateArea('ellipse', 10, 5)).toBeCloseTo(157.08, 2);
    });

    test('Sector: r=10, angle=90 = 25 * PI', () => {
        expect(CalculatorLogic.calculateArea('sector', 10, 90)).toBeCloseTo(78.54, 2);
    });
});
