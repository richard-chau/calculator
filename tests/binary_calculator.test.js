const CalculatorLogic = require('../core_logic');

describe('Binary Calculator Logic', () => {
    test('adds binary numbers', () => {
        const result = CalculatorLogic.calculateBinary('1010', '110', '+');
        expect(result.binary).toBe('10000');
        expect(result.decimal).toBe('16');
    });

    test('subtracts binary numbers', () => {
        const result = CalculatorLogic.calculateBinary('1010', '110', '-');
        expect(result.binary).toBe('100');
        expect(result.decimal).toBe('4');
    });

    test('multiplies binary numbers', () => {
        const result = CalculatorLogic.calculateBinary('1010', '11', '*');
        expect(result.binary).toBe('11110');
        expect(result.decimal).toBe('30');
    });

    test('divides binary numbers', () => {
        const result = CalculatorLogic.calculateBinary('1010', '10', '/');
        expect(result.binary).toBe('101');
        expect(result.decimal).toBe('5');
    });

    test('handles division by zero', () => {
        const result = CalculatorLogic.calculateBinary('1010', '0', '/');
        expect(result).toBeNull();
    });

    test('handles invalid input', () => {
        const result = CalculatorLogic.calculateBinary('102', '110', '+');
        expect(result).toBeNull();
    });
});
