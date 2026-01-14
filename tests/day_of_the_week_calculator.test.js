const CalculatorLogic = require('../core_logic');

describe('Day of the Week Calculator Logic', () => {
    test('Calculates day of the week correctly for 2026-01-14', () => {
        const result = CalculatorLogic.calculateDayOfWeek('2026-01-14');
        expect(result.dayName).toBe('Wednesday');
        expect(result.isLeapYear).toBe(false);
        expect(result.dayOfYear).toBe(14);
        expect(result.daysRemaining).toBe(351);
    });

    test('Identifies leap year correctly for 2024-02-29', () => {
        const result = CalculatorLogic.calculateDayOfWeek('2024-02-29');
        expect(result.dayName).toBe('Thursday');
        expect(result.isLeapYear).toBe(true);
        expect(result.dayOfYear).toBe(60);
    });

    test('Calculates correctly for 2000-01-01', () => {
        const result = CalculatorLogic.calculateDayOfWeek('2000-01-01');
        expect(result.dayName).toBe('Saturday');
        expect(result.isLeapYear).toBe(true);
        expect(result.dayOfYear).toBe(1);
    });

    test('Returns null for invalid date', () => {
        const result = CalculatorLogic.calculateDayOfWeek('invalid-date');
        expect(result).toBeNull();
    });
});
