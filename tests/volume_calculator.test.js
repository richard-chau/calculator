const CalculatorLogic = require('../core_logic');

describe('Volume Calculator Logic', () => {
    test('Cube: side 10 = 1000', () => {
        expect(CalculatorLogic.calculateVolume('cube', 10)).toBe(1000);
    });

    test('Rectangular Tank: 10x5x2 = 100', () => {
        expect(CalculatorLogic.calculateVolume('rect_tank', 10, 5, 2)).toBe(100);
    });

    test('Cylinder: r=10, h=5 = 500 * PI', () => {
        expect(CalculatorLogic.calculateVolume('cylinder', 10, 5)).toBeCloseTo(1570.8, 1);
    });

    test('Sphere: r=10 = (4/3) * PI * 1000', () => {
        expect(CalculatorLogic.calculateVolume('sphere', 10)).toBeCloseTo(4188.79, 1);
    });

    test('Cone: r=10, h=5 = (1/3) * PI * 100 * 5', () => {
        expect(CalculatorLogic.calculateVolume('cone', 10, 5)).toBeCloseTo(523.6, 1);
    });

    test('Pyramid: l=10, w=5, h=3 = (1/3) * 10 * 5 * 3 = 50', () => {
        expect(CalculatorLogic.calculateVolume('pyramid', 10, 5, 3)).toBeCloseTo(50, 5);
    });
});
