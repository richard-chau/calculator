const CalculatorLogic = require('../core_logic');

describe('Missing Logic Coverage Tests', () => {

    // --- Salary Calculator ---
    describe('Salary Calculator', () => {
        test('Salary: $52,000/year, 40hr/week', () => {
            // $52k / 52 weeks = $1000/week
            // $1000 / 40 hours = $25/hour
            const res = CalculatorLogic.calculateSalary(52000, 'year', 40, 5, 0, 0);
            
            expect(res.unadjusted.year).toBeCloseTo(52000, 0);
            expect(res.unadjusted.week).toBeCloseTo(1000, 0);
            expect(res.unadjusted.hour).toBeCloseTo(25, 2);
        });

        test('Salary: $25/hour, 40hr/week, 10 holidays', () => {
            // Unadjusted: $25 * 40 * 52 = $52,000
            // Adjusted: Deduct 10 days (80 hours). 
            // Total work hours/year = (52*5*8) = 2080 hours.
            // Adjusted hours = 2080 - (10*8) = 2000 hours.
            // Adjusted Year Pay = 2000 * $25 = $50,000.
            
            // The logic in core_logic:
            // annualAdjusted = hourlyRate * (hoursPerWeek / daysPerWeek) * (workingDaysPerYear - totalNonWorkingDays)
            // rate=25, hpw=40, dpw=5, workDays=260, nonWork=10
            // 25 * (8) * (250) = 200 * 250 = 50,000
            
            const res = CalculatorLogic.calculateSalary(25, 'hour', 40, 5, 10, 0);
            expect(res.adjusted.year).toBeCloseTo(50000, 0);
        });
    });

    // --- Sales Tax Calculator ---
    describe('Sales Tax Calculator', () => {
        test('Calculate Tax: $100 before, 10% rate', () => {
            const res = CalculatorLogic.calculateSalesTax(100, 10, null);
            expect(res.tax).toBe(10);
            expect(res.after).toBe(110);
        });

        test('Calculate Before: $110 after, 10% rate', () => {
            const res = CalculatorLogic.calculateSalesTax(null, 10, 110);
            expect(res.tax).toBeCloseTo(10, 2);
            expect(res.before).toBeCloseTo(100, 2);
        });

        test('Calculate Rate: $100 before, $110 after', () => {
            const res = CalculatorLogic.calculateSalesTax(100, null, 110);
            expect(res.tax).toBe(10);
            expect(res.rate).toBe(10);
        });
    });

    // --- Date Calculator ---
    describe('Date Calculator', () => {
        test('Interval: Jan 1 to Jan 31', () => {
            const res = CalculatorLogic.calculateDateInterval('2023-01-01', '2023-01-31', false);
            expect(res.totalDays).toBe(30);
        });

        test('Interval: Jan 1 to Jan 31 (Include End)', () => {
            const res = CalculatorLogic.calculateDateInterval('2023-01-01', '2023-01-31', true);
            expect(res.totalDays).toBe(31);
        });
    });

});
