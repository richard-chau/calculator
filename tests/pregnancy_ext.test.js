const CalculatorLogic = require('../core_logic.js');

describe('Pregnancy Extended Calculations', () => {
    test('calculatePregnancy with conception date', () => {
        const conceptionDate = '2025-01-01';
        const res = CalculatorLogic.calculatePregnancy(conceptionDate, 'conception');
        // Due date should be 266 days after conception (280 - 14)
        // 2025-01-01 + 266 days
        const expectedDue = new Date(new Date(conceptionDate).getTime() + 266 * 24 * 60 * 60 * 1000);
        expect(res.dueDate.toDateString()).toBe(expectedDue.toDateString());
    });

    test('calculatePregnancy with due date', () => {
        const dueDate = '2025-10-08';
        const res = CalculatorLogic.calculatePregnancy(dueDate, 'due');
        expect(res.dueDate.toDateString()).toBe(new Date(dueDate).toDateString());
        // LMP should be 280 days before due date
        const expectedLMP = new Date(new Date(dueDate).getTime() - 280 * 24 * 60 * 60 * 1000);
        expect(res.lmp.toDateString()).toBe(expectedLMP.toDateString());
    });

    test('calculatePregnancyConception from due date', () => {
        const dueDate = '2025-10-08';
        const res = CalculatorLogic.calculatePregnancyConception(dueDate, 'due');
        // Conception is 266 days before due date
        const expectedConception = new Date(new Date(dueDate).getTime() - 266 * 24 * 60 * 60 * 1000);
        expect(res.conceptionDate.toDateString()).toBe(expectedConception.toDateString());
    });

    test('calculatePregnancyConception from LMP', () => {
        const lmp = '2025-01-01';
        const res = CalculatorLogic.calculatePregnancyConception(lmp, 'lmp');
        // Conception is 14 days after LMP
        const expectedConception = new Date(new Date(lmp).getTime() + 14 * 24 * 60 * 60 * 1000);
        expect(res.conceptionDate.toDateString()).toBe(expectedConception.toDateString());
    });
});
