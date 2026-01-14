const CalculatorLogic = require('../core_logic');

describe('Time Calculator Logic', () => {
    test('adds time correctly', () => {
        const res = CalculatorLogic.calculateTime(1, 30, 0, 2, 45, 0, '+');
        expect(res.hours).toBe(4);
        expect(res.minutes).toBe(15);
        expect(res.seconds).toBe(0);
        expect(res.negative).toBe(false);
    });

    test('subtracts time correctly', () => {
        const res = CalculatorLogic.calculateTime(5, 0, 0, 2, 30, 0, '-');
        expect(res.hours).toBe(2);
        expect(res.minutes).toBe(30);
        expect(res.seconds).toBe(0);
        expect(res.negative).toBe(false);
    });

    test('handles negative results correctly', () => {
        const res = CalculatorLogic.calculateTime(1, 0, 0, 2, 0, 0, '-');
        expect(res.hours).toBe(1);
        expect(res.minutes).toBe(0);
        expect(res.seconds).toBe(0);
        expect(res.negative).toBe(true);
    });

    test('normalizes minutes and seconds', () => {
        const res = CalculatorLogic.calculateTime(0, 0, 0, 0, 125, 75, '+');
        expect(res.hours).toBe(2);
        expect(res.minutes).toBe(6);
        expect(res.seconds).toBe(15);
    });
});
