const CalculatorLogic = require('../core_logic');

describe('Conversion Calculator Logic', () => {
    test('converts length correctly', () => {
        expect(CalculatorLogic.convertUnits(1, 'kilometer', 'meter', 'length')).toBe(1000);
        expect(CalculatorLogic.convertUnits(1, 'mile', 'meter', 'length')).toBeCloseTo(1609.344, 2);
        expect(CalculatorLogic.convertUnits(12, 'inch', 'foot', 'length')).toBeCloseTo(1, 5);
    });

    test('converts weight correctly', () => {
        expect(CalculatorLogic.convertUnits(1, 'kilogram', 'gram', 'weight')).toBe(1000);
        expect(CalculatorLogic.convertUnits(1, 'pound', 'kilogram', 'weight')).toBeCloseTo(0.453592, 4);
    });

    test('converts temperature correctly', () => {
        expect(CalculatorLogic.convertUnits(0, 'celsius', 'fahrenheit', 'temperature')).toBe(32);
        expect(CalculatorLogic.convertUnits(100, 'celsius', 'fahrenheit', 'temperature')).toBe(212);
        expect(CalculatorLogic.convertUnits(32, 'fahrenheit', 'celsius', 'temperature')).toBe(0);
        expect(CalculatorLogic.convertUnits(0, 'celsius', 'kelvin', 'temperature')).toBe(273.15);
    });
});
