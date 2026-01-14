const CalculatorLogic = require('../core_logic');

describe('Body Surface Area Calculator Logic', () => {
    test('BSA for 70kg, 175cm', () => {
        const res = CalculatorLogic.calculateBSA(70, 175);
        
        expect(res.mosteller).toBeCloseTo(1.8447, 4);
        expect(res.duBois).toBeCloseTo(1.8481, 4);
    });

    test('BSA for 100kg, 190cm', () => {
        const res = CalculatorLogic.calculateBSA(100, 190);
        
        // Mosteller: sqrt(100 * 190 / 3600) = sqrt(19000/3600) = 2.2973
        expect(res.mosteller).toBeCloseTo(2.2973, 4);
    });
});
