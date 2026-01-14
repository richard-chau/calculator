/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');
const CalculatorLogic = require('../core_logic');
const Controllers = require('../app_controllers');

function loadHTML(filename) {
    const html = fs.readFileSync(path.resolve(__dirname, `../${filename}`), 'utf8');
    document.documentElement.innerHTML = html;
    window.CalculatorLogic = CalculatorLogic;
    Object.assign(window, Controllers);
}

describe('System Smoke Tests - All Pages', () => {

    test('Fraction Calculator UI', () => {
        loadHTML('fraction-calculator.html');
        document.getElementById('fN1').value = '1';
        document.getElementById('fD1').value = '4';
        document.getElementById('fN2').value = '1';
        document.getElementById('fD2').value = '4';
        document.getElementById('fOp').value = '+';
        
        window.calculateFraction();
        // Our logic simplifies: 1/4 + 1/4 = 2/4 -> 1/2
        expect(document.getElementById('resFrac').innerText).toMatch(/1\/2/);
    });

    test('Random Generator UI', () => {
        loadHTML('random-number-generator.html');
        document.getElementById('rMin').value = '100';
        document.getElementById('rMax').value = '100';
        
        window.generateRandom();
        expect(document.getElementById('resRand').innerText.toString()).toBe('100');
    });

    test('Auto Loan UI', () => {
        loadHTML('auto-loan-calculator.html');
        window.calculateAutoLoan();
        expect(document.getElementById('resAMonthly').innerText).not.toBe('');
        expect(document.getElementById('aResult').style.display).toBe('block');
    });

    test('Interest Calculator UI', () => {
        loadHTML('interest-calculator.html');
        window.calculateInterest();
        expect(document.getElementById('resITotal').innerText).not.toBe('');
    });

    test('BMI UI', () => {
        loadHTML('bmi-calculator.html');
        document.getElementById('bmiFeet').value = '5';
        document.getElementById('bmiInches').value = '10';
        document.getElementById('bmiWeight').value = '160';
        
        // This page has an inline script with runBMI function
        // JSDOM might need help if it's not globally available
        if (typeof window.runBMI === 'function') {
            window.runBMI();
        } else {
            // Fallback: manually trigger the controller if the inline script failed to bind
            Controllers.calculateBMI();
        }
        
        expect(document.getElementById('resBMI').innerText).toBe('23.0');
    });

    test('Calorie UI', () => {
        loadHTML('calorie-calculator.html');
        // This page might use app_controllers.js
        window.calculateCalories();
        expect(document.getElementById('cResult').style.display).toBe('block');
    });

    test('Percentage UI', () => {
        loadHTML('percentage-calculator.html');
        window.calcP1();
        expect(document.getElementById('resP1').style.display).toBe('block');
        window.calcP2();
        expect(document.getElementById('resP2').style.display).toBe('block');
    });

    test('Age UI', () => {
        loadHTML('age-calculator.html');
        document.getElementById('dob').value = '1990-01-01';
        document.getElementById('ageAt').value = '2026-01-14';
        window.calculateAge();
        expect(document.getElementById('ageString').innerText).toMatch(/36 years/);
    });

    test('Loan UI', () => {
        loadHTML('loan-calculator.html');
        window.calculateLoan();
        expect(document.getElementById('lResult').style.display).toBe('block');
    });

    test('Mortgage UI', () => {
        loadHTML('mortgage-calculator.html');
        // Uses runAdvancedMortgage inline
        if (typeof window.runAdvancedMortgage === 'function') {
            window.runAdvancedMortgage();
        } else {
            Controllers.calculateMortgage();
        }
        expect(document.getElementById('mResult').style.display).toBe('block');
    });

    test('Scientific Calculator UI', () => {
        loadHTML('scientific-calculator.html');
        
        // Setup mathjs for the script
        window.math = require('mathjs');
        
        // Load script.js logic manually since JSDOM doesn't run scripts
        const scriptPath = path.resolve(__dirname, '../script.js');
        const scriptContent = fs.readFileSync(scriptPath, 'utf8');
        
        // Execute script to register window.calc
        try {
            // Use indirect eval to execute in global scope
            (0, eval)(scriptContent);
        } catch (e) {
            // Ignore re-declaration errors if test runs multiple times
            if (!e.message.includes('has already been declared')) {
                // console.error(e); // Optional: debug
            }
        }
        
        // Initialize calc
        if (window.calc && window.calc.init) {
             window.calc.init();
        }

        // Test calculation: 1 + 1 = 2
        // Ensure clean state
        if (window.calc) window.calc.expression = '';
        
        window.calc.input('1');
        window.calc.cmd('+');
        window.calc.input('1');
        window.calc.solve();
        
        const output = document.getElementById('sciOutPut');
        expect(output.value).toBe('2');
    });

    test('Body Fat UI', () => {
        loadHTML('body-fat-calculator.html');
        // Default values: Waist 32, Neck 15, Height 5'10"
        window.calculateBodyFat();
        // Just check if result is displayed and looks reasonable
        expect(document.getElementById('bfResult').style.display).toBe('block');
        expect(document.getElementById('resBF').innerText).toMatch(/\d+(\.\d+)?%/);
    });

    test('Date Calculator UI', () => {
        loadHTML('date-calculator.html');
        document.getElementById('d1').value = '2024-01-01';
        document.getElementById('d2').value = '2025-01-01';
        window.calculateDateInterval();
        expect(document.getElementById('dateResult').style.display).toBe('block');
        expect(document.getElementById('resTotalDays').innerText).toMatch(/367 days/); // Leap year 2024 + include end day
    });

    test('Add/Subtract Date UI', () => {
        loadHTML('date-calculator.html');
        document.getElementById('adsStart').value = '2026-01-14';
        document.getElementById('adsD').value = '10';
        document.querySelector('input[name="adsOp"][value="add"]').checked = true;
        window.addSubtractDate();
        expect(document.getElementById('adsResult').style.display).toBe('block');
        expect(document.getElementById('resAdsDate').innerText).toMatch(/Jan 24 2026/);
    });

    test('Salary Calculator UI', () => {
        loadHTML('salary-calculator.html');
        document.getElementById('sAmount').value = '52000';
        document.getElementById('sPer').value = 'year'; // $52k/year approx $1000/week
        window.calculateSalary();
        expect(document.getElementById('salaryResult').style.display).toBe('block');
        expect(document.getElementById('unWeekly').innerText).toMatch(/\$1,000/);
    });

    test('Sales Tax UI', () => {
        loadHTML('sales-tax-calculator.html');
        document.getElementById('stBefore').value = '100';
        document.getElementById('stRate').value = '10';
        window.calculateSalesTax();
        expect(document.getElementById('stResult').style.display).toBe('block');
        expect(document.getElementById('stTaxAmount').innerText).toBe('$10.00');
        expect(document.getElementById('stAfter').value).toBe('110.00');
    });

    test('Investment UI', () => {
        loadHTML('investment-calculator.html');
        document.getElementById('invPrincipal').value = '10000';
        document.getElementById('invTerm').value = '10';
        document.getElementById('invRate').value = '7';
        document.getElementById('invContrib').value = '100';
        window.calculateInvestment();
        expect(document.getElementById('invResult').style.display).toBe('block');
        expect(document.getElementById('resInvTotal').innerText).not.toBe('');
    });

    test('Simple Interest UI', () => {
        loadHTML('simple-interest-calculator.html');
        document.getElementById('siPrincipal').value = '10000';
        document.getElementById('siRate').value = '5';
        document.getElementById('siTerm').value = '10';
        window.calculateSimpleInterest();
        expect(document.getElementById('siResult').style.display).toBe('block');
        expect(document.getElementById('resSITotal').innerText).toBe('$15,000.00');
    });

    test('CD UI', () => {
        loadHTML('cd-calculator.html');
        document.getElementById('cdPrincipal').value = '10000';
        document.getElementById('cdRate').value = '4.5';
        document.getElementById('cdTerm').value = '12';
        document.getElementById('cdFreq').value = '12';
        window.calculateCD();
        expect(document.getElementById('cdResult').style.display).toBe('block');
        expect(document.getElementById('resCDTotal').innerText).toBe('$10,459.40');
    });

    test('Discount UI', () => {
        loadHTML('discount-calculator.html');
        document.getElementById('dPrice').value = '100';
        document.getElementById('dRate').value = '20';
        window.calculateDiscount();
        expect(document.getElementById('dResult').style.display).toBe('block');
        expect(document.getElementById('resDFinal').innerText).toBe('$80.00');
    });

    test('ROI UI', () => {
        loadHTML('roi-calculator.html');
        document.getElementById('roiInvested').value = '1000';
        document.getElementById('roiReturned').value = '1200';
        document.getElementById('roiYears').value = '1';
        window.calculateROI();
        expect(document.getElementById('roiResult').style.display).toBe('block');
        expect(document.getElementById('resROI').innerText).toBe('20.00%');
    });

    test('Margin UI', () => {
        loadHTML('margin-calculator.html');
        document.getElementById('mCost').value = '100';
        document.getElementById('mRevenue').value = '125';
        window.calculateMargin();
        expect(document.getElementById('marginResult').style.display).toBe('block');
        expect(document.getElementById('resMMargin').innerText).toBe('20.00%');
        expect(document.getElementById('resMMarkup').innerText).toBe('25.00%');
    });

    test('Percent Error UI', () => {
        loadHTML('percent-error-calculator.html');
        document.getElementById('peExperimental').value = '90';
        document.getElementById('peTheoretical').value = '100';
        window.calculatePercentError();
        expect(document.getElementById('peResult').style.display).toBe('block');
        expect(document.getElementById('resPE').innerText).toBe('10.00%');
    });
});