const CalculatorLogic = require('../core_logic');

describe('Finance Calculator (TVM) Logic', () => {
    test('solves for FV correctly', () => {
        // PV=-10000, I=5%, N=120, PMT=-100
        const fv = CalculatorLogic.calculateTVM(120, 5, -10000, -100, 0, 'fv', 0);
        // Principal part: 10000 * (1 + 0.05/12)^120 = 16470.09
        // PMT part: 100 * ((1 + 0.05/12)^120 - 1) / (0.05/12) = 15528.23
        // Total = 31998.32
        expect(fv).toBeCloseTo(31998.32, 0);
    });

    test('solves for PMT correctly', () => {
        const pmt = CalculatorLogic.calculateTVM(120, 5, -10000, 0, 31998.32, 'pmt', 0);
        expect(pmt).toBeCloseTo(-100, 0);
    });

    test('solves for PV correctly', () => {
        const pv = CalculatorLogic.calculateTVM(120, 5, 0, -100, 31998.32, 'pv', 0);
        expect(pv).toBeCloseTo(-10000, 0);
    });

    test('solves for N correctly', () => {
        const n = CalculatorLogic.calculateTVM(0, 5, -10000, -100, 31998.32, 'n', 0);
        expect(n).toBeCloseTo(120, 0);
    });
});
