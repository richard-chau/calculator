const CalculatorLogic = require('../core_logic');

describe('Rental Property Calculator Logic', () => {
    test('calculates rental metrics correctly', () => {
        const params = {
            price: 200000,
            down: 40000,
            rate: 4.5,
            term: 30,
            closing: 6000,
            repairs: 5000,
            monthlyRent: 1500,
            vacancy: 5,
            management: 10,
            annualTax: 2400,
            annualInsurance: 800,
            annualHOA: 0,
            annualMaintenance: 1200,
            annualOther: 0
        };

        const res = CalculatorLogic.calculateRentalProperty(params);

        // Initial Investment: 40000 + 6000 + 5000 = 51000
        expect(res.totalInitialInvestment).toBe(51000);

        // Monthly Mortgage: Loan 160000, 4.5%, 30y -> 810.70
        expect(res.monthlyMortgage).toBeCloseTo(810.70, 1);

        // Net Monthly Income: 1500 - 5% vacancy - 10% mgmt = 1500 - 75 - 150 = 1275
        expect(res.netMonthlyIncome).toBe(1275);

        // Monthly operating expenses: (2400+800+1200)/12 = 4400/12 = 366.67
        expect(res.totalOperatingExpenses).toBeCloseTo(366.67, 1);

        // Monthly Cash Flow: 1275 - 366.67 - 810.70 = 97.63
        expect(res.monthlyCashFlow).toBeCloseTo(97.63, 1);

        // NOI: (1275 - 366.67) * 12 = 10900
        expect(res.annualNOI).toBeCloseTo(10900, 0);

        // Cap Rate: 10900 / 200000 = 5.45%
        expect(res.capRate).toBeCloseTo(5.45, 2);

        // Cash on Cash: (97.63 * 12) / 51000 = 1171.56 / 51000 = 2.297%
        expect(res.cashOnCash).toBeCloseTo(2.30, 1);
    });
});
