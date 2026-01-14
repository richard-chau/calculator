// The "Database" of Calculators
// Defines inputs, logic, and labels for the Universal Engine

const CALCULATORS = {
    // --- FINANCIAL ---
    'mortgage': {
        title: 'Mortgage Calculator',
        category: 'Financial',
        description: 'Calculate your monthly mortgage payment.',
        fields: [
            { id: 'price', label: 'Home Price', type: 'money', default: 400000 },
            { id: 'down', label: 'Down Payment', type: 'money', default: 80000 },
            { id: 'term', label: 'Loan Term', type: 'years', default: 30 },
            { id: 'rate', label: 'Interest Rate', type: 'percent', default: 3.5 }
        ],
        calculate: (vals) => {
            const P = vals.price - vals.down;
            const r = (vals.rate / 100) / 12;
            const n = vals.term * 12;
            if (r === 0) return { 'Monthly Payment': P / n };
            
            const m = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const total = m * n;
            return {
                'Monthly Pay': '$' + m.toFixed(2),
                'Total Interest': '$' + (total - P).toFixed(2),
                'Total Payment': '$' + total.toFixed(2)
            };
        }
    },
    'savings': {
        title: 'Savings Calculator',
        category: 'Financial',
        description: 'Calculate how much you can save over time.',
        fields: [
            { id: 'principal', label: 'Initial Amount', type: 'money', default: 1000 },
            { id: 'years', label: 'Years', type: 'years', default: 10 },
            { id: 'rate', label: 'Interest Rate', type: 'percent', default: 5 },
            { id: 'contrib', label: 'Monthly Contribution', type: 'money', default: 100 }
        ],
        calculate: (vals) => {
            const months = vals.years * 12;
            const r = (vals.rate / 100) / 12;
            let balance = vals.principal;
            for (let i = 0; i < months; i++) {
                balance = balance * (1 + r) + vals.contrib;
            }
            return {
                'Total Savings': '$' + balance.toFixed(2),
                'Total Interest': '$' + (balance - vals.principal - vals.contrib * months).toFixed(2)
            };
        }
    },
    'vat': {
        title: 'VAT Calculator',
        category: 'Financial',
        description: 'Add or remove VAT from an amount.',
        fields: [
            { id: 'amount', label: 'Amount', type: 'money', default: 100 },
            { id: 'rate', label: 'VAT Rate', type: 'percent', default: 20 }
        ],
        calculate: (vals) => {
            const vat = vals.amount * (vals.rate / 100);
            return {
                'VAT Amount': '$' + vat.toFixed(2),
                'Total Inc. VAT': '$' + (vals.amount + vat).toFixed(2)
            };
        }
    },
    'auto-loan': {
        title: 'Auto Loan Calculator',
        category: 'Financial',
        description: 'Estimate your monthly car payments.',
        fields: [
            { id: 'price', label: 'Auto Price', type: 'money', default: 35000 },
            { id: 'term', label: 'Loan Term', type: 'months', default: 60 },
            { id: 'rate', label: 'Interest Rate', type: 'percent', default: 4.5 },
            { id: 'tax', label: 'Sales Tax', type: 'percent', default: 7 }
        ],
        calculate: (vals) => {
            const taxedPrice = vals.price * (1 + vals.tax/100);
            const r = (vals.rate / 100) / 12;
            const n = vals.term;
            
            const m = taxedPrice * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            return {
                'Monthly Pay': '$' + m.toFixed(2),
                'Total Cost': '$' + (m * n).toFixed(2)
            };
        }
    },
    'investment': {
        title: 'Investment Calculator',
        category: 'Financial',
        description: 'Calculate investment growth over time.',
        fields: [
            { id: 'start', label: 'Starting Amount', type: 'money', default: 10000 },
            { id: 'years', label: 'Investment Length', type: 'years', default: 10 },
            { id: 'rate', label: 'Return Rate', type: 'percent', default: 6 },
            { id: 'contrib', label: 'Add. Contribution/Year', type: 'money', default: 5000 }
        ],
        calculate: (vals) => {
            let total = vals.start;
            for(let i=0; i<vals.years; i++) {
                total = total * (1 + vals.rate/100) + vals.contrib;
            }
            return {
                'End Balance': '$' + total.toFixed(2),
                'Total Profit': '$' + (total - vals.start - (vals.contrib * vals.years)).toFixed(2)
            };
        }
    },
    'roi': {
        title: 'ROI Calculator',
        category: 'Financial',
        description: 'Calculate Return on Investment.',
        fields: [
            { id: 'invested', label: 'Amount Invested', type: 'money', default: 1000 },
            { id: 'returned', label: 'Amount Returned', type: 'money', default: 1200 },
            { id: 'years', label: 'Investment Time (years)', type: 'number', default: 1 }
        ],
        calculate: (vals) => {
            const profit = vals.returned - vals.invested;
            const roi = (profit / vals.invested) * 100;
            return {
                'Total Profit': '$' + profit.toFixed(2),
                'ROI': roi.toFixed(2) + '%'
            };
        }
    },
    'margin': {
        title: 'Margin Calculator',
        category: 'Financial',
        description: 'Calculate gross margin and markup.',
        fields: [
            { id: 'cost', label: 'Cost', type: 'money', default: 100 },
            { id: 'revenue', label: 'Revenue', type: 'money', default: 125 }
        ],
        calculate: (vals) => {
            const profit = vals.revenue - vals.cost;
            const margin = (profit / vals.revenue) * 100;
            const markup = (profit / vals.cost) * 100;
            return {
                'Gross Profit': '$' + profit.toFixed(2),
                'Gross Margin': margin.toFixed(2) + '%',
                'Markup': markup.toFixed(2) + '%'
            };
        }
    },
    'amortization': {
        title: 'Amortization Calculator',
        category: 'Financial',
        description: 'Calculate your loan amortization schedule.',
        fields: [
            { id: 'amount', label: 'Loan Amount', type: 'money', default: 200000 },
            { id: 'term', label: 'Loan Term', type: 'years', default: 30 },
            { id: 'rate', label: 'Interest Rate', type: 'percent', default: 5 }
        ],
        calculate: (vals) => {
            const P = vals.amount;
            const r = (vals.rate / 100) / 12;
            const n = vals.term * 12;
            let m = (r === 0) ? P / n : P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            return {
                'Monthly Payment': '$' + m.toFixed(2),
                'Total Payment': '$' + (m * n).toFixed(2),
                'Total Interest': '$' + (m * n - P).toFixed(2)
            };
        }
    },
    'rent-vs-buy': {
        title: 'Rent vs. Buy Calculator',
        category: 'Financial',
        description: 'Compare the costs of renting vs. buying a home.',
        fields: [
            { id: 'homePrice', label: 'Home Price', type: 'money', default: 400000 },
            { id: 'monthlyRent', label: 'Monthly Rent', type: 'money', default: 2000 }
        ],
        calculate: (vals) => {
            // Simplified logic for the search preview
            const res = CalculatorLogic.calculateRentVsBuy({ homePrice: vals.homePrice, monthlyRent: vals.monthlyRent });
            return {
                'Buy Net Cost': '$' + res.buyNetCost.toFixed(2),
                'Rent Net Cost': '$' + res.rentNetCost.toFixed(2),
                'Better': res.better
            };
        }
    },
    'house-affordability': {
        title: 'House Affordability Calculator',
        category: 'Financial',
        description: 'Estimate how much house you can afford.',
        fields: [
            { id: 'income', label: 'Annual Income', type: 'money', default: 100000 },
            { id: 'down', label: 'Down Payment', type: 'money', default: 20000 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateHouseAffordability(vals.income, vals.down, 500, 6.5, 30, 3000, 1200);
            return {
                'Affordable Price': '$' + res.affordablePrice.toFixed(0)
            };
        }
    },
    'debt-to-income': {
        title: 'Debt-to-Income Ratio Calculator',
        category: 'Financial',
        description: 'Calculate your DTI ratio.',
        fields: [
            { id: 'income', label: 'Annual Income', type: 'money', default: 100000 },
            { id: 'housing', label: 'Monthly Housing', type: 'money', default: 2000 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateDTI(vals.income, vals.housing, 400, 200, 100, 0);
            return {
                'Front-End DTI': res.frontEndDTI.toFixed(1) + '%',
                'Back-End DTI': res.backEndDTI.toFixed(1) + '%'
            };
        }
    },
    'refinance': {
        title: 'Refinance Calculator',
        category: 'Financial',
        description: 'Compare current vs. new mortgage.',
        fields: [
            { id: 'balance', label: 'Loan Balance', type: 'money', default: 300000 },
            { id: 'newRate', label: 'New Rate', type: 'percent', default: 4.5 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateRefinance(vals.balance, 6.5, 25, vals.newRate, 30, 6000);
            return {
                'Monthly Savings': '$' + res.monthlySavings.toFixed(2),
                'Break-even': res.breakEvenMonths.toFixed(1) + ' months'
            };
        }
    },
    'rent-affordability': {
        title: 'Rent Calculator',
        category: 'Financial',
        description: 'Estimate how much rent you can afford.',
        fields: [
            { id: 'income', label: 'Annual Income', type: 'money', default: 60000 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateRentAffordability(vals.income, 30);
            return {
                'Affordable Rent': '$' + res.affordableRent.toFixed(2)
            };
        }
    },
    'apr': {
        title: 'APR Calculator',
        category: 'Financial',
        description: 'Calculate the true APR including fees.',
        fields: [
            { id: 'amount', label: 'Loan Amount', type: 'money', default: 300000 },
            { id: 'fees', label: 'Upfront Fees', type: 'money', default: 5000 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateAPR(vals.amount, 6.5, 30, vals.fees);
            return {
                'APR': res.apr.toFixed(3) + '%'
            };
        }
    },
    '401k': {
        title: '401k Calculator',
        category: 'Financial',
        description: 'Calculate your retirement savings in a 401k plan.',
        fields: [
            { id: 'age', label: 'Current Age', type: 'number', default: 30 },
            { id: 'salary', label: 'Annual Salary', type: 'money', default: 75000 },
            { id: 'contrib', label: 'Contribution Rate', type: 'percent', default: 10 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculate401k(vals.age, 65, 50000, vals.salary, 3, vals.contrib, 50, 6, 7);
            return {
                'Final Balance': '$' + res.finalBalance.toLocaleString(undefined, {maximumFractionDigits:0})
            };
        }
    },
    'annuity': {
        title: 'Annuity Calculator',
        category: 'Financial',
        description: 'Calculate the future value of an annuity.',
        fields: [
            { id: 'principal', label: 'Starting Principal', type: 'money', default: 0 },
            { id: 'pmt', label: 'Periodic Deposit', type: 'money', default: 1000 },
            { id: 'years', label: 'Number of Years', type: 'number', default: 10 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateAnnuity(vals.principal, vals.pmt, vals.years, 6, 12, 'end');
            return {
                'Future Value': '$' + res.futureValue.toLocaleString(undefined, {maximumFractionDigits:2})
            };
        }
    },
    'auto-lease': {
        title: 'Auto Lease Calculator',
        category: 'Financial',
        description: 'Calculate monthly lease payments for a vehicle.',
        fields: [
            { id: 'price', label: 'Vehicle Price', type: 'money', default: 30000 },
            { id: 'term', label: 'Lease Term', type: 'months', default: 36 },
            { id: 'residual', label: 'Residual Value', type: 'money', default: 18000 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateAutoLease(vals.price, 2000, 0, 7, vals.term, 0.0025, vals.residual);
            return {
                'Monthly Lease': '$' + res.totalMonthly.toFixed(2)
            };
        }
    },

    // --- FITNESS ---
    'bmi': {
        title: 'BMI Calculator',
        category: 'Fitness',
        description: 'Calculate Body Mass Index.',
        fields: [
            { id: 'height_ft', label: 'Height (ft)', type: 'number', default: 5 },
            { id: 'height_in', label: 'Height (in)', type: 'number', default: 10 },
            { id: 'weight', label: 'Weight (lbs)', type: 'number', default: 160 }
        ],
        calculate: (vals) => {
            const h = (vals.height_ft * 12) + vals.height_in;
            const bmi = 703 * vals.weight / (h * h);
            let status = 'Normal';
            if(bmi < 18.5) status = 'Underweight';
            if(bmi >= 25) status = 'Overweight';
            if(bmi >= 30) status = 'Obese';
            
            return {
                'BMI': bmi.toFixed(1) + ' kg/m²',
                'Status': status
            };
        }
    },
    'calorie': {
        title: 'Calorie Calculator',
        category: 'Fitness',
        description: 'Estimate daily calories to maintain weight.',
        fields: [
            { id: 'age', label: 'Age', type: 'number', default: 25 },
            { id: 'weight', label: 'Weight (lbs)', type: 'number', default: 160 },
            { id: 'height_ft', label: 'Height (ft)', type: 'number', default: 5 },
            { id: 'height_in', label: 'Height (in)', type: 'number', default: 10 }
        ],
        calculate: (vals) => {
            // Mifflin-St Jeor Equation (Approx for Male)
            const w = vals.weight * 0.453592;
            const h = ((vals.height_ft * 12) + vals.height_in) * 2.54;
            const bmr = (10 * w) + (6.25 * h) - (5 * vals.age) + 5; 
            
            return {
                'BMR (Basal Rate)': Math.round(bmr) + ' kcal/day',
                'Maintain Weight': Math.round(bmr * 1.2) + ' kcal/day'
            };
        }
    },
    'bmr': {
        title: 'BMR Calculator',
        category: 'Fitness',
        description: 'Basal Metabolic Rate estimate.',
        fields: [
            { id: 'age', label: 'Age', type: 'number', default: 25 },
            { id: 'weight', label: 'Weight (lbs)', type: 'number', default: 160 },
            { id: 'height_ft', label: 'Height (ft)', type: 'number', default: 5 },
            { id: 'height_in', label: 'Height (in)', type: 'number', default: 10 }
        ],
        calculate: (vals) => {
            const w = vals.weight * 0.453592;
            const h = ((vals.height_ft * 12) + vals.height_in) * 2.54;
            const bmr = (10 * w) + (6.25 * h) - (5 * vals.age) + 5; 
            return {
                'BMR': Math.round(bmr) + ' kcal/day'
            };
        }
    },
    'body-fat': {
        title: 'Body Fat Calculator',
        category: 'Fitness',
        description: 'US Navy Method estimate.',
        fields: [
             { id: 'waist', label: 'Waist (in)', type: 'number', default: 32 },
             { id: 'neck', label: 'Neck (in)', type: 'number', default: 15 },
             { id: 'height_ft', label: 'Height (ft)', type: 'number', default: 5 },
             { id: 'height_in', label: 'Height (in)', type: 'number', default: 10 }
        ],
        calculate: (vals) => {
            const h = (vals.height_ft * 12) + vals.height_in;
            // Simplified formula for men
            const bodyFat = 86.010 * Math.log10(vals.waist - vals.neck) - 70.041 * Math.log10(h) + 36.76;
            return {
                'Body Fat': bodyFat.toFixed(1) + ' %',
                'Fat Mass': (vals.waist * bodyFat/100).toFixed(1) + ' lbs' // Rough calc
            };
        }
    },

    // --- MATH ---
    'percentage': {
        title: 'Percentage Calculator',
        category: 'Math',
        description: 'Solve percentage problems.',
        fields: [
            { id: 'what', label: 'What is', type: 'percent', default: 10 },
            { id: 'of', label: '% of', type: 'number', default: 100 }
        ],
        calculate: (vals) => {
            return {
                'Result': (vals.what / 100) * vals.of
            };
        }
    },
    'percent-error': {
        title: 'Percent Error Calculator',
        category: 'Math',
        description: 'Calculate the percentage error between experimental and theoretical values.',
        fields: [
            { id: 'exp', label: 'Experimental Value', type: 'number', default: 95 },
            { id: 'theo', label: 'Theoretical Value', type: 'number', default: 100 }
        ],
        calculate: (vals) => {
            const error = Math.abs((vals.exp - vals.theo) / vals.theo) * 100;
            return {
                'Percentage Error': error.toFixed(2) + '%'
            };
        }
    },
    'fraction': {
        title: 'Fraction Calculator',
        category: 'Math',
        description: 'Add two fractions.',
        fields: [
            { id: 'n1', label: 'Numerator 1', type: 'number', default: 1 },
            { id: 'd1', label: 'Denominator 1', type: 'number', default: 2 },
            { id: 'n2', label: 'Numerator 2', type: 'number', default: 1 },
            { id: 'd2', label: 'Denominator 2', type: 'number', default: 3 }
        ],
        calculate: (vals) => {
            // n1/d1 + n2/d2
            const top = (vals.n1 * vals.d2) + (vals.n2 * vals.d1);
            const bot = vals.d1 * vals.d2;
            return {
                'Result': `${top}/${bot}`,
                'Decimal': (top/bot).toFixed(4)
            };
        }
    },
    'random': {
        title: 'Random Number Generator',
        category: 'Math',
        description: 'Generate a random number between ranges.',
        fields: [
            { id: 'min', label: 'Lower Limit', type: 'number', default: 1 },
            { id: 'max', label: 'Upper Limit', type: 'number', default: 100 }
        ],
        calculate: (vals) => {
            return {
                'Result': Math.floor(Math.random() * (vals.max - vals.min + 1)) + vals.min
            };
        }
    },
    'area': {
        title: 'Area Calculator',
        category: 'Math',
        description: 'Calculate the area of various shapes like rectangles, circles, triangles, etc.',
        fields: [
            { id: 'shape', label: 'Shape', type: 'select', options: ['rectangle', 'circle', 'triangle', 'trapezoid', 'ellipse', 'sector'], default: 'rectangle' },
            { id: 'p1', label: 'Parameter 1', type: 'number', default: 10 },
            { id: 'p2', label: 'Parameter 2', type: 'number', default: 5 }
        ],
        calculate: (vals) => {
             // Basic rectangle calc for the search preview
             return { 'Area': vals.p1 * vals.p2 };
        }
    },
    'volume': {
        title: 'Volume Calculator',
        category: 'Math',
        description: 'Calculate the volume of various shapes like cubes, cylinders, spheres, etc.',
        fields: [
            { id: 'shape', label: 'Shape', type: 'select', options: ['cube', 'rect_tank', 'cylinder', 'sphere', 'cone', 'pyramid'], default: 'cube' },
            { id: 'p1', label: 'Parameter 1', type: 'number', default: 10 },
            { id: 'p2', label: 'Parameter 2', type: 'number', default: 5 }
        ],
        calculate: (vals) => {
             return { 'Volume': Math.pow(vals.p1, 3) };
        }
    },
    'zscore': {
        title: 'Z-score Calculator',
        category: 'Math',
        description: 'Calculate the z-score of a value given the mean and standard deviation.',
        fields: [
            { id: 'val', label: 'Value', type: 'number', default: 110 },
            { id: 'mean', label: 'Mean', type: 'number', default: 100 },
            { id: 'std', label: 'Std Dev', type: 'number', default: 15 }
        ],
        calculate: (vals) => {
            return { 'Z-score': (vals.val - vals.mean) / vals.std };
        }
    },
    'binary': {
        title: 'Binary Calculator',
        category: 'Math',
        description: 'Perform binary arithmetic operations.',
        fields: [
            { id: 'v1', label: 'Value 1', type: 'text', default: '1010' },
            { id: 'v2', label: 'Value 2', type: 'text', default: '110' },
            { id: 'op', label: 'Operation', type: 'select', options: ['+', '-', '*', '/'], default: '+' }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateBinary(vals.v1, vals.v2, vals.op);
            if (!res) return { 'Error': 'Invalid input' };
            return {
                'Binary': res.binary,
                'Decimal': res.decimal,
                'Hex': '0x' + res.hex
            };
        }
    },
    'bac': {
        title: 'BAC Calculator',
        category: 'Fitness',
        description: 'Estimate Blood Alcohol Content.',
        fields: [
            { id: 'gender', label: 'Gender', type: 'select', options: ['m', 'f'], default: 'm' },
            { id: 'weight', label: 'Weight (lbs)', type: 'number', default: 160 },
            { id: 'alcohol', label: 'Alcohol (grams)', type: 'number', default: 28 },
            { id: 'time', label: 'Time (hours)', type: 'number', default: 1 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateBAC(vals.gender, vals.weight, vals.alcohol, vals.time);
            return { 'BAC': res.toFixed(3) + '%' };
        }
    },
    'circle': {
        title: 'Circle Calculator',
        category: 'Math',
        description: 'Calculate circle properties.',
        fields: [
            { id: 'val', label: 'Value', type: 'number', default: 10 },
            { id: 'type', label: 'Type', type: 'select', options: ['radius', 'diameter', 'circumference', 'area'], default: 'radius' }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateCircle(vals.val, vals.type);
            return {
                'Radius': res.radius.toFixed(2),
                'Area': res.area.toFixed(2)
            };
        }
    },
    'day-of-the-week': {
        title: 'Day of the Week Calculator',
        category: 'Other',
        description: 'Find the day of the week for any date.',
        fields: [
            { id: 'date', label: 'Target Date', type: 'text', default: '2026-01-14' }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateDayOfWeek(vals.date);
            if (!res) return { 'Error': 'Invalid Date' };
            return {
                'Day': res.dayName,
                'Leap Year': res.isLeapYear ? 'Yes' : 'No'
            };
        }
    },
    'tip': {
        title: 'Tip Calculator',
        category: 'Other',
        description: 'Calculate tips and split bills.',
        fields: [
            { id: 'bill', label: 'Bill Amount', type: 'money', default: 50 },
            { id: 'tip', label: 'Tip Percentage', type: 'percent', default: 15 },
            { id: 'people', label: 'Number of People', type: 'number', default: 1 }
        ],
        calculate: (vals) => {
            const res = CalculatorLogic.calculateTip(vals.bill, vals.tip, vals.people);
            return {
                'Tip Amount': '$' + res.tipAmount.toFixed(2),
                'Total Bill': '$' + res.total.toFixed(2),
                'Per Person': '$' + res.totalPerPerson.toFixed(2)
            };
        }
    }
};
