const CalculatorLogic = require('../core_logic.js');

describe('Budget Calculator Logic', () => {
    test('should calculate budget correctly with basic inputs', () => {
        const inputs = {
            income: {
                salary: 5000,
                pension: 0,
                investments: 0,
                other: 0,
                taxRate: 20
            },
            expenses: {
                housing: {
                    mortgage: 1000,
                    propTax: 200,
                    rent: 0,
                    ins: 100,
                    hoa: 0,
                    maint: 50,
                    utils: 200
                },
                transportation: {
                    autoLoan: 300,
                    autoIns: 100,
                    gas: 100,
                    autoMaint: 50,
                    parking: 0,
                    other: 0
                },
                debt: {
                    creditCard: 100,
                    studentLoan: 200,
                    other: 0
                },
                living: {
                    food: 400,
                    clothing: 100,
                    supplies: 50,
                    mealsOut: 150,
                    other: 50
                },
                healthcare: {
                    medIns: 200,
                    medSpending: 50
                },
                children: {
                    childCare: 0,
                    tuition: 0,
                    childSupport: 0,
                    other: 0
                },
                savings: {
                    savings401k: 500, // Before tax
                    collegeSaving: 0, // Before tax
                    investments: 200,
                    emergencyFund: 100
                },
                misc: {
                    pet: 50,
                    gifts: 50,
                    hobbies: 50,
                    entertainment: 50,
                    travel: 100,
                    other: 0
                }
            }
        };

        const result = CalculatorLogic.calculateBudget(inputs);

        // Gross Income = 5000
        // Pre-tax contributions = 500 (401k) + 0 (college) = 500
        // Taxable Income = 5000 - 500 = 4500
        // Tax = 4500 * 0.20 = 900
        // Net Income = 5000 - 900 = 4100
        
        // Expenses Sum:
        // Housing: 1000+200+100+50+200 = 1550
        // Trans: 300+100+100+50 = 550
        // Debt: 100+200 = 300
        // Living: 400+100+50+150+50 = 750
        // Healthcare: 200+50 = 250
        // Children: 0
        // Savings (including pre-tax): 500 + 200 + 100 = 800
        // Misc: 50+50+50+50+100 = 300
        // Total Expenses = 1550 + 550 + 300 + 750 + 250 + 0 + 800 + 300 = 4500
        
        // Net Budget = 4100 - 4500 = -400

        expect(result.grossIncome).toBe(5000);
        expect(result.tax).toBe(900);
        expect(result.netIncome).toBe(4100);
        expect(result.totalExpenses).toBe(4500);
        expect(result.netBudget).toBe(-400);
    });
});
