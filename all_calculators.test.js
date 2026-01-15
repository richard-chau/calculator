const CalculatorLogic = require('./core_logic');

describe('Universal Calculator - Logic Unit Tests', () => {

    // --- Financial ---
    describe('Financial Calculators', () => {
        test('Mortgage: $400k, 20% down, 3.5%, 30yr', () => {
            const res = CalculatorLogic.calculateMortgage(400000, 80000, 3.5, 30);
            expect(res.monthly).toBeCloseTo(1436.98, 1);
        });

        test('Mortgage Advanced: $400k, 20% down, 3.5%, 30yr with $500 extra', () => {
            const res = CalculatorLogic.calculateMortgageAdvanced(400000, 80000, 3.5, 30, 500);
            expect(res.monthlyTotal).toBeCloseTo(1936.98, 1);
            expect(res.monthsTaken).toBeLessThan(360);
        });

        test('Loan: $10k, 5%, 5yr', () => {
            const res = CalculatorLogic.calculateLoan(10000, 5, 5);
            expect(res.monthly).toBeCloseTo(188.71, 1);
        });

        test('Auto Loan: $35k, 60mo, 4.5%, 7% tax', () => {
            const res = CalculatorLogic.calculateAutoLoan(35000, 60, 4.5, 7);
            expect(res.monthly).toBeCloseTo(698.4, 0);
        });

        test('Interest: $10k principal, 5% rate, 10 years', () => {
            const res = CalculatorLogic.calculateInterest(10000, 5, 10);
            expect(res.total).toBeCloseTo(16288.9, 0);
        });

        test('Salary: $52,000/year, 40h/week', () => {
            const res = CalculatorLogic.calculateSalary(52000, 'year', 40, 5, 0, 0);
            expect(res.unadjusted.week).toBe(1000);
            expect(res.unadjusted.hour).toBe(25);
        });

        test('Sales Tax: $100 before, 10% rate', () => {
            const res = CalculatorLogic.calculateSalesTax(100, 10, null);
            expect(res.after).toBe(110);
            expect(res.tax).toBe(10);
        });

        test('Investment: $10k, 10 years, 7%, $100 monthly', () => {
            const res = CalculatorLogic.calculateInvestment(10000, 10, 7, 100, 12);
            expect(res.totalValue).toBeCloseTo(37405.1, 1);
            expect(res.totalPrincipal).toBe(22000);
        });

        test('Currency: 100 USD to EUR (0.92 rate)', () => {
            const res = CalculatorLogic.calculateCurrency(100, 1.0, 0.92);
            expect(res).toBeCloseTo(92, 2);
        });

        test('Debt Consolidation: $15k debt, 8%, 5yr', () => {
            const debts = [{ balance: 5000, rate: 18, monthly: 200 }, { balance: 10000, rate: 12, monthly: 300 }];
            const res = CalculatorLogic.calculateDebtConsolidation(debts, 8, 5);
            expect(res.totalBalance).toBe(15000);
            expect(res.currentMonthly).toBe(500);
            // New monthly for 15k at 8% for 5 years: approx 304.15
            expect(res.newMonthly).toBeCloseTo(304.15, 1);
            expect(res.monthlySavings).toBeCloseTo(195.85, 1);
        });

        test('Debt Payoff: $10k, 15%, $300/mo', () => {
            const res = CalculatorLogic.calculateDebtPayoff(10000, 15, 300);
            expect(res.months).toBe(47);
            expect(res.totalPayment).toBe(14100);
        });
    });

    // --- Health ---
    describe('Health Calculators', () => {
        test('BMI: 5ft 10in, 160lbs', () => {
            const res = CalculatorLogic.calculateBMI(5, 10, 160);
            expect(res.bmi).toBeCloseTo(22.95, 1);
            expect(res.status).toBe("Normal weight");
        });

        test('Body Fat: Waist 32, Neck 15, 5ft 10in', () => {
            const res = CalculatorLogic.calculateBodyFat(32, 15, 5, 10);
            // US Navy formula result for these inputs is approx 13.36%
            expect(res).toBeCloseTo(13.36, 1);
        });

        test('Calories: 30yo Male, 5ft 10in, 180lbs', () => {
            const res = CalculatorLogic.calculateCalories(30, 'm', 5, 10, 180);
            // MSJ formula: 1782.7
            expect(res.bmr).toBeCloseTo(1782.7, 1);
            expect(res.maintenance).toBeCloseTo(2139.3, 0);
        });

        test('Pace: 20 min for 3.1 miles', () => {
            const res = CalculatorLogic.calculatePace(1200, 3.1);
            expect(res.paceMin).toBe(6);
            expect(res.paceSec).toBe(27);
        });
    });

    // --- Math ---
    describe('Math Calculators', () => {
        describe('Fraction Calculator', () => {
            test('Addition: 1/2 + 1/3 = 5/6', () => {
                const res = CalculatorLogic.calculateFraction(1, 2, 1, 3, '+');
                expect(res.n).toBe(5); expect(res.d).toBe(6);
            });
            test('Subtraction: 1/2 - 1/4 = 1/4', () => {
                const res = CalculatorLogic.calculateFraction(1, 2, 1, 4, '-');
                expect(res.n).toBe(1); expect(res.d).toBe(4);
            });
            test('Multiplication: 2/3 * 3/4 = 1/2', () => {
                const res = CalculatorLogic.calculateFraction(2, 3, 3, 4, '*');
                expect(res.n).toBe(1); expect(res.d).toBe(2);
            });
            test('Division: 1/2 / 1/2 = 1/1', () => {
                const res = CalculatorLogic.calculateFraction(1, 2, 1, 2, '/');
                expect(res.n).toBe(1); expect(res.d).toBe(1);
            });
        });

        test('Percentage: What is 15% of 200?', () => {
            expect(CalculatorLogic.percentOf(15, 200)).toBe(30);
        });

        test('Percentage: 50 is what percent of 200?', () => {
            expect(CalculatorLogic.percentWhat(50, 200)).toBe(25);
        });

        test('Random Generator: range 1-10', () => {
            const res = CalculatorLogic.randomInt(1, 10);
            expect(res).toBeGreaterThanOrEqual(1);
            expect(res).toBeLessThanOrEqual(10);
        });

        test('Standard Deviation: [10, 2, 38, 23, 38, 23, 21]', () => {
            const res = CalculatorLogic.calculateStandardDeviation([10, 2, 38, 23, 38, 23, 21]);
            expect(res.mean).toBeCloseTo(22.14, 2);
            expect(res.stdDev).toBeCloseTo(12.30, 2);
        });

        test('Triangle: 3, 4, 5', () => {
            const res = CalculatorLogic.calculateTriangle(3, 4, 5, 'sss');
            expect(res.area).toBe(6);
            expect(res.perimeter).toBe(12);
            expect(res.angles[2]).toBe(90);
        });
    });

    // --- Other ---
    describe('Other Calculators', () => {
        test('GPA: A(3), B(3)', () => {
            const res = CalculatorLogic.calculateGPA([{ grade: 'A', credits: 3 }, { grade: 'B', credits: 3 }]);
            expect(res).toBe(3.5);
        });

        test('Concrete: 10x10x4in', () => {
            const res = CalculatorLogic.calculateConcrete(10, 10, 4);
            expect(res.volumeFt3).toBeCloseTo(33.33, 1);
            expect(res.bags80lb).toBe(56);
        });

        test('Age: 1990-01-01 to 2026-01-14', () => {
            const res = CalculatorLogic.calculateAge('1990-01-01', '2026-01-14');
            expect(res).toMatch(/36 years/);
        });

        test('Age: Invalid input', () => {
            expect(CalculatorLogic.calculateAge('invalid', '2026-01-14')).toBe("Invalid Date");
        });

        test('Date Interval: 2024-01-01 to 2025-01-01 (include end)', () => {
            const res = CalculatorLogic.calculateDateInterval('2024-01-01', '2025-01-01', true);
            expect(res.totalDays).toBe(367); // 2024 is leap year
        });
    });

});