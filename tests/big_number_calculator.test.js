const CalculatorLogic = require('../core_logic');

describe('Big Number Calculator Logic', () => {
    test('Large integer addition', () => {
        const x = '12345678901234567890';
        const y = '1';
        const res = CalculatorLogic.calculateBigNumber(x, y, 'plus', 0);
        expect(res).toBe('12345678901234567891');
    });

    test('High precision division', () => {
        const x = '1';
        const y = '3';
        const res = CalculatorLogic.calculateBigNumber(x, y, 'divide', 10);
        expect(res).toBe('0.3333333333');
    });

    test('Factorial', () => {
        const x = '10';
        const res = CalculatorLogic.calculateBigNumber(x, null, 'factor', 0);
        expect(res).toBe('3628800');
    });
});
