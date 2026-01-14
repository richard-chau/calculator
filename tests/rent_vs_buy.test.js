const CalculatorLogic = require('../core_logic.js');

describe('Rent vs Buy Calculator Logic', () => {
    test('calculateRentVsBuy basic scenario', () => {
        const params = {
            stayYears: 7,
            homePrice: 400000,
            downPayment: 80000,
            interestRate: 3.5,
            loanTerm: 30,
            propertyTaxRate: 1.2,
            maintenanceRate: 1.0,
            homeInsurance: 1200,
            appreciationRate: 3.0,
            buyingClosingCosts: 2.0,
            sellingClosingCosts: 6.0,
            monthlyRent: 2000,
            rentInsurance: 15,
            rentInflationRate: 2.0,
            investmentReturnRate: 5.0
        };

        const result = CalculatorLogic.calculateRentVsBuy(params);

        expect(result).toHaveProperty('buyNetCost');
        expect(result).toHaveProperty('rentNetCost');
        expect(result).toHaveProperty('better');
        expect(result).toHaveProperty('difference');
        
        expect(result.buyNetCost).toBeGreaterThan(0);
        expect(result.rentNetCost).toBeGreaterThan(0);
    });

    test('Buying is better when appreciation is high', () => {
        const params = {
            stayYears: 10,
            homePrice: 300000,
            downPayment: 60000,
            interestRate: 3.0,
            loanTerm: 30,
            propertyTaxRate: 1.0,
            maintenanceRate: 0.5,
            homeInsurance: 1000,
            appreciationRate: 10.0, // High appreciation
            buyingClosingCosts: 2.0,
            sellingClosingCosts: 5.0,
            monthlyRent: 3000, // High rent
            rentInsurance: 20,
            rentInflationRate: 5.0,
            investmentReturnRate: 2.0
        };

        const result = CalculatorLogic.calculateRentVsBuy(params);
        expect(result.better).toBe('Buy');
    });

    test('Renting is better when staying for short time', () => {
        const params = {
            stayYears: 1, // Short stay
            homePrice: 500000,
            downPayment: 100000,
            interestRate: 5.0,
            loanTerm: 30,
            propertyTaxRate: 1.5,
            maintenanceRate: 1.5,
            homeInsurance: 2000,
            appreciationRate: 1.0,
            buyingClosingCosts: 3.0,
            sellingClosingCosts: 6.0,
            monthlyRent: 1500, // Low rent
            rentInsurance: 15,
            rentInflationRate: 1.0,
            investmentReturnRate: 8.0 // High investment return
        };

        const result = CalculatorLogic.calculateRentVsBuy(params);
        expect(result.better).toBe('Rent');
    });
});
