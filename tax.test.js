const CalculatorLogic = require('./core_logic');

describe('Income Tax Calculator Logic', () => {
    test('calculates single income tax correctly (50k)', () => {
        const res = CalculatorLogic.calculateIncomeTax(50000, 'single');
        // Taxable: 50000 - 14600 = 35400
        // 11600 * 0.10 = 1160
        // (35400 - 11600) * 0.12 = 23800 * 0.12 = 2856
        // Total = 1160 + 2856 = 4016
        expect(res.tax).toBeCloseTo(4016, 0);
    });

    test('calculates single income tax correctly (100k)', () => {
        const res = CalculatorLogic.calculateIncomeTax(100000, 'single');
        // Taxable: 100000 - 14600 = 85400
        // 11600 * 0.10 = 1160
        // (47150 - 11600) * 0.12 = 35550 * 0.12 = 4266
        // (85400 - 47150) * 0.22 = 38250 * 0.22 = 8415
        // Total = 1160 + 4266 + 8415 = 13841
        expect(res.tax).toBeCloseTo(13841, 0);
    });
});
