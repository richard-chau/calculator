const CalculatorLogic = require('../core_logic');

describe('Boat Loan Calculator Logic', () => {
    test('Standard boat loan: $50k price, 5yr term, 5.5% rate, $5k down', () => {
        const res = CalculatorLogic.calculateBoatLoan(50000, 5, 0, 5.5, 5000, 0, 0, 0);
        
        expect(res.principal).toBe(45000);
        expect(res.monthly).toBeCloseTo(859.55, 2);
        expect(res.totalPayment).toBeCloseTo(51573.14, 2);
    });

    test('Boat loan with tax and fees: $50k price, 5yr term, 5.5% rate, $5k down, $2k tax, $500 fees', () => {
        const res = CalculatorLogic.calculateBoatLoan(50000, 5, 0, 5.5, 5000, 0, 2000, 500);
        
        expect(res.principal).toBe(47500);
        expect(res.monthly).toBeCloseTo(907.31, 2);
    });
});
