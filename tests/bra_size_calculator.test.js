const CalculatorLogic = require('../core_logic');

describe('Bra Size Calculator Logic', () => {
    test('US Bra Size: 32 bust, 30 band (inches)', () => {
        const res = CalculatorLogic.calculateBraSize(32, 30, 'in');
        expect(res.us).toBe("30B");
        expect(res.uk).toBe("30B");
    });

    test('US Bra Size: 35 bust, 32 band (inches)', () => {
        const res = CalculatorLogic.calculateBraSize(35, 32, 'in');
        // diff = 3 -> C
        expect(res.us).toBe("32C");
    });

    test('EU Bra Size: 89 bust, 75 band (cm)', () => {
        const res = CalculatorLogic.calculateBraSize(89, 75, 'cm');
        // diff = 14 -> B
        expect(res.eu).toBe("75B");
    });
});
