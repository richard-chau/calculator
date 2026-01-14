const CalculatorLogic = require('./core_logic');

describe('Pregnancy Calculator Logic', () => {
    test('calculates due date correctly', () => {
        // LMP: Jan 1, 2024
        // Due Date: Oct 7, 2024 (280 days later)
        const res = CalculatorLogic.calculatePregnancy('2024-01-01');
        expect(res.dueDate.toISOString().split('T')[0]).toBe('2024-10-07');
    });
});
