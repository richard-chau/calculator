const CalculatorLogic = require('../core_logic');

describe('VAT Calculator Logic', () => {
    test('adds VAT correctly', () => {
        const res = CalculatorLogic.calculateVAT(100, 20, 'add');
        expect(res.net).toBe(100);
        expect(res.vat).toBe(20);
        expect(res.gross).toBe(120);
    });

    test('removes VAT correctly', () => {
        const res = CalculatorLogic.calculateVAT(120, 20, 'remove');
        expect(res.net).toBe(100);
        expect(res.vat).toBe(20);
        expect(res.gross).toBe(120);
    });

    test('handles decimal rates', () => {
        const res = CalculatorLogic.calculateVAT(100, 7.5, 'add');
        expect(res.vat).toBe(7.5);
        expect(res.gross).toBe(107.5);
    });
});
