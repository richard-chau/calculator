const CalculatorLogic = require('../core_logic');

describe('Average Return Calculator Logic', () => {
    test('Multiple Returns: 10% (1y 2m), -2% (5m), 15% (2y 3m)', () => {
        const data = [
            { return: 10, years: 1, months: 2 },
            { return: -2, years: 0, months: 5 },
            { return: 15, years: 2, months: 3 }
        ];
        const res = CalculatorLogic.calculateAverageReturn(data, 'returns');
        
        // Cumulative: 1.1 * 0.98 * 1.15 = 1.2397 => 23.97%
        expect(res.cumulativeReturn).toBeCloseTo(23.97, 2);
        // Total Years: 1 + 2/12 + 5/12 + 2 + 3/12 = 3 + 10/12 = 3.8333
        // Avg: (1.2397)^(1/3.8333) - 1 = 0.0577 => 5.77%
        expect(res.averageReturn).toBeCloseTo(5.77, 2);
    });

    test('Cash Flow Based: Simple Case', () => {
        // Start $1000, 1 year later $1100. Should be 10%.
        const data = {
            beginBalance: 1000,
            beginDate: '2020-01-01',
            endBalance: 1100,
            endDate: '2021-01-01',
            flows: []
        };
        const res = CalculatorLogic.calculateAverageReturn(data, 'cashflow');
        expect(res.averageReturn).toBeCloseTo(10, 1);
    });

    test('Cash Flow Based: With Deposit', () => {
        // Start $1000, deposit $1000 at 6 months, end $2100 at 1 year.
        // NPV = -1000 + -1000/(1+r)^0.5 + 2100/(1+r) = 0
        // If r=0.1: -1000 - 1000/1.0488 + 2100/1.1 = -1000 - 953.46 + 1909.09 = -44.37
        // If r=0.06: -1000 - 1000/1.0295 + 2100/1.06 = -1000 - 971.34 + 1981.13 = 9.79
        const data = {
            beginBalance: 1000,
            beginDate: '2020-01-01',
            endBalance: 2100,
            endDate: '2021-01-01',
            flows: [{ amount: 1000, date: '2020-07-01', type: 'd' }]
        };
        const res = CalculatorLogic.calculateAverageReturn(data, 'cashflow');
        expect(res.averageReturn).toBeGreaterThan(6);
        expect(res.averageReturn).toBeLessThan(10);
    });
});
