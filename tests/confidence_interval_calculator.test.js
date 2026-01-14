const CalculatorLogic = require('../core_logic');

describe('Confidence Interval Calculator Logic', () => {
    test('Basic Confidence Interval calculation (95%)', () => {
        // sampleMean, sampleSize, stdDev, confidenceLevel
        const res = CalculatorLogic.calculateConfidenceInterval(100, 25, 15, 95);
        
        // Z for 95% = 1.960
        // Margin = 1.960 * (15 / sqrt(25)) = 1.960 * 3 = 5.88
        expect(res.marginOfError).toBeCloseTo(5.88, 2);
        expect(res.lowerLimit).toBeCloseTo(94.12, 2);
        expect(res.upperLimit).toBeCloseTo(105.88, 2);
    });

    test('Confidence Interval calculation (99%)', () => {
        const res = CalculatorLogic.calculateConfidenceInterval(100, 25, 15, 99);
        
        // Z for 99% = 2.576
        // Margin = 2.576 * 3 = 7.728
        expect(res.marginOfError).toBeCloseTo(7.728, 3);
    });
});