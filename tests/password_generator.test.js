const CalculatorLogic = require('../core_logic');

describe('Password Generator Logic', () => {
    test('generates password of correct length', () => {
        const res = CalculatorLogic.generatePassword(10, true, true, true, true);
        expect(res.length).toBe(10);
    });

    test('respects character set choices', () => {
        const res = CalculatorLogic.generatePassword(100, true, false, false, false);
        expect(res).toMatch(/^[A-Z]+$/);
        
        const res2 = CalculatorLogic.generatePassword(100, false, true, false, false);
        expect(res2).toMatch(/^[a-z]+$/);

        const res3 = CalculatorLogic.generatePassword(100, false, false, true, false);
        expect(res3).toMatch(/^[0-9]+$/);
    });

    test('returns empty string if no charset selected', () => {
        const res = CalculatorLogic.generatePassword(10, false, false, false, false);
        expect(res).toBe("");
    });
});
