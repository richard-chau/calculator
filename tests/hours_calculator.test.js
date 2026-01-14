const CalculatorLogic = require('../core_logic');

describe('Hours Calculator Logic', () => {
    test('calculates duration between same day morning and afternoon', () => {
        const res = CalculatorLogic.calculateHours(9, 0, 'am', 5, 0, 'pm');
        expect(res.hours).toBe(8);
        expect(res.minutes).toBe(0);
        expect(res.totalHours).toBe(8);
    });

    test('calculates duration with minutes', () => {
        const res = CalculatorLogic.calculateHours(8, 30, 'am', 4, 45, 'pm');
        expect(res.hours).toBe(8);
        expect(res.minutes).toBe(15);
        expect(res.totalHours).toBe(8.25);
    });

    test('handles overnight duration', () => {
        const res = CalculatorLogic.calculateHours(10, 0, 'pm', 6, 0, 'am');
        expect(res.hours).toBe(8);
        expect(res.minutes).toBe(0);
    });

    test('handles 12 AM/PM correctly', () => {
        // 12 PM is noon
        const res = CalculatorLogic.calculateHours(12, 0, 'pm', 1, 0, 'pm');
        expect(res.hours).toBe(1);
        
        // 12 AM is midnight
        const res2 = CalculatorLogic.calculateHours(12, 0, 'am', 1, 0, 'am');
        expect(res2.hours).toBe(1);
    });
});
