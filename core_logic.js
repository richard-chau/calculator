// Core Calculation Logic - Pure Functions
(function(root) {
    const CalculatorLogic = {};

    // --- Financial ---
    /**
     * Advanced Mortgage Calculation with Amortization Schedule and Extra Payments
     */
    CalculatorLogic.calculateMortgageAdvanced = function(price, down, rate, termYears, extraMonthly = 0, tax = 0, insurance = 0, hoa = 0) {
        let principal = price - down;
        const monthlyRate = (rate / 100) / 12;
        const totalMonths = termYears * 12;
        
        const monthlyTax = tax / 12;
        const monthlyInsurance = insurance / 12;
        const monthlyHOA = hoa;
        const monthlyExtra = monthlyTax + monthlyInsurance + monthlyHOA;

        // Calculate standard monthly payment (P&I)
        let standardMonthlyPI = (monthlyRate === 0) 
            ? principal / totalMonths 
            : principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);

        const schedule = [];
        let balance = principal;
        let totalInterest = 0;
        let monthsTaken = 0;

        for (let i = 1; i <= totalMonths; i++) {
            if (balance <= 0) break;

            const interestPayment = balance * monthlyRate;
            let principalPayment = standardMonthlyPI - interestPayment + extraMonthly;
            
            if (principalPayment > balance) {
                principalPayment = balance;
            }

            balance -= principalPayment;
            totalInterest += interestPayment;
            monthsTaken = i;

            schedule.push({
                month: i,
                interest: interestPayment,
                principal: principalPayment,
                balance: Math.max(0, balance)
            });
        }

        return {
            monthlyPI: standardMonthlyPI,
            monthlyTotal: standardMonthlyPI + extraMonthly + monthlyExtra,
            baseMonthly: standardMonthlyPI,
            totalInterest: totalInterest,
            totalPayment: principal + totalInterest + ((monthlyExtra + extraMonthly) * monthsTaken),
            monthsTaken: monthsTaken,
            schedule: schedule
        };
    };

    CalculatorLogic.calculateMortgage = function(price, down, rate, termYears) {
        const res = CalculatorLogic.calculateMortgageAdvanced(price, down, rate, termYears);
        return {
            monthly: res.baseMonthly,
            totalInterest: res.totalInterest,
            totalPayment: res.totalPayment
        };
    };

    /**
     * Budget Calculator Logic
     * @param {Object} inputs - Grouped inputs for income and expenses
     */
    CalculatorLogic.calculateBudget = function(inputs) {
        const income = inputs.income || {};
        const expenses = inputs.expenses || {};

        const grossIncome = (income.salary || 0) + (income.pension || 0) + (income.investments || 0) + (income.other || 0);
        
        const preTaxContributions = (expenses.savings ? (expenses.savings.savings401k || 0) + (expenses.savings.collegeSaving || 0) : 0);
        
        const taxableIncome = Math.max(0, grossIncome - preTaxContributions);
        const tax = taxableIncome * ((income.taxRate || 0) / 100);
        const netIncome = grossIncome - tax;

        let totalExpenses = 0;
        const categoryTotals = {};

        for (const category in expenses) {
            let catTotal = 0;
            for (const item in expenses[category]) {
                catTotal += (expenses[category][item] || 0);
            }
            categoryTotals[category] = catTotal;
            totalExpenses += catTotal;
        }

        return {
            grossIncome,
            tax,
            netIncome,
            totalExpenses,
            netBudget: netIncome - totalExpenses,
            categoryTotals
        };
    };

    CalculatorLogic.calculateLoan = function(amount, rate, termYears) {
        const P = amount;
        const r = (rate / 100) / 12;
        const n = termYears * 12;
        let m = (r === 0) ? P / n : P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        
        const schedule = [];
        let balance = P;
        let totalInterest = 0;

        for (let i = 1; i <= n; i++) {
            if (balance <= 0) break;
            const interestPayment = balance * r;
            let principalPayment = m - interestPayment;
            
            if (principalPayment > balance) {
                principalPayment = balance;
            }

            balance -= principalPayment;
            totalInterest += interestPayment;

            schedule.push({
                month: i,
                interest: interestPayment,
                principal: principalPayment,
                balance: Math.max(0, balance)
            });
        }

        return { 
            monthly: m, 
            totalInterest: totalInterest, 
            totalPayment: P + totalInterest,
            schedule: schedule 
        };
    };

    CalculatorLogic.calculatePayment = function(type, amount, term, rate, payment) {
        const r = (rate / 100) / 12;
        const n = term * 12;

        if (type === 'payment') {
            const m = (r === 0) ? amount / n : amount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            return { payment: m, total: m * n, interest: (m * n) - amount };
        } else if (type === 'amount') {
            const p = (r === 0) ? payment * n : payment * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
            return { amount: p, total: payment * n, interest: (payment * n) - p };
        } else if (type === 'term') {
            if (r === 0) return { term: (amount / payment) / 12, total: amount, interest: 0 };
            if (payment <= amount * r) return { error: "Payment too low to cover interest" };
            const n_calc = Math.log(payment / (payment - amount * r)) / Math.log(1 + r);
            return { term: n_calc / 12, total: payment * n_calc, interest: (payment * n_calc) - amount };
        }
        return null;
    };

    CalculatorLogic.calculateRetirement = function(currentAge, retireAge, currentSavings, monthlyContrib, annualReturn, inflation, monthlyExpense) {
        let yearsToRetire = retireAge - currentAge;
        let monthsToRetire = yearsToRetire * 12;
        let monthlyReturn = (annualReturn / 100) / 12;
        let monthlyInflation = (inflation / 100) / 12;
        
        let totalAtRetirement = currentSavings;
        for (let i = 0; i < monthsToRetire; i++) {
            totalAtRetirement = totalAtRetirement * (1 + monthlyReturn) + monthlyContrib;
        }
        
        let futureMonthlyExpense = monthlyExpense * Math.pow(1 + monthlyInflation, monthsToRetire);
        
        let balance = totalAtRetirement;
        let realMonthlyReturn = (1 + monthlyReturn) / (1 + monthlyInflation) - 1;

        let n;
        if (realMonthlyReturn <= 0) {
            n = balance / futureMonthlyExpense;
        } else if (futureMonthlyExpense <= balance * realMonthlyReturn) {
            n = 1200; // Lasts 100+ years (practically forever)
        } else {
            n = -Math.log(1 - (balance * realMonthlyReturn) / futureMonthlyExpense) / Math.log(1 + realMonthlyReturn);
        }

        return {
            totalAtRetirement,
            futureMonthlyExpense,
            yearsLasted: n / 12
        };
    };

    CalculatorLogic.calculateInflation = function(amount, years, rate) {
        const finalValue = amount * Math.pow(1 + rate / 100, years);
        return { 
            finalValue: finalValue, 
            cumulativeInflation: ((finalValue - amount) / amount) * 100 
        };
    };

    CalculatorLogic.calculateIncomeTax = function(income, status = 'single') {
        const standardDeduction = status === 'single' ? 14600 : 29200;
        let taxableIncome = Math.max(0, income - standardDeduction);
        let tax = 0;

        const brackets = [
            { limit: 11600, rate: 0.10 },
            { limit: 47150, rate: 0.12 },
            { limit: 100525, rate: 0.22 },
            { limit: 191950, rate: 0.24 },
            { limit: 243725, rate: 0.32 },
            { limit: 609350, rate: 0.35 },
            { limit: Infinity, rate: 0.37 }
        ];

        let prevLimit = 0;
        for (const bracket of brackets) {
            if (taxableIncome > prevLimit) {
                const amountInBracket = Math.min(taxableIncome, bracket.limit) - prevLimit;
                tax += amountInBracket * bracket.rate;
                prevLimit = bracket.limit;
            } else {
                break;
            }
        }

        return {
            taxableIncome,
            tax,
            effectiveRate: (tax / income) * 100,
            takeHome: income - tax
        };
    };

    CalculatorLogic.calculatePregnancy = function(dateStr, type = 'lmp') {
        let lmp;
        const inputDate = new Date(dateStr);
        if (isNaN(inputDate.getTime())) return null;

        if (type === 'lmp') {
            lmp = inputDate;
        } else if (type === 'conception') {
            lmp = new Date(inputDate.getTime() - 14 * 24 * 60 * 60 * 1000);
        } else if (type === 'due') {
            lmp = new Date(inputDate.getTime() - 280 * 24 * 60 * 60 * 1000);
        } else {
            return null;
        }

        const dueDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
        const conceptionDate = new Date(lmp.getTime() + 14 * 24 * 60 * 60 * 1000);
        const today = new Date();
        const diff = today - lmp;
        const weeks = Math.floor(diff / (7 * 24 * 60 * 60 * 1000));
        const days = Math.floor((diff % (7 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000));

        return {
            lmp,
            dueDate,
            conceptionDate,
            currentProgress: { weeks, days },
            trimester: weeks < 13 ? 1 : weeks < 27 ? 2 : 3
        };
    };

    CalculatorLogic.calculatePregnancyConception = function(dateStr, type = 'due') {
        const inputDate = new Date(dateStr);
        if (isNaN(inputDate.getTime())) return null;

        let conceptionDate;
        if (type === 'due') {
            conceptionDate = new Date(inputDate.getTime() - 266 * 24 * 60 * 60 * 1000);
        } else if (type === 'lmp') {
            conceptionDate = new Date(inputDate.getTime() + 14 * 24 * 60 * 60 * 1000);
        } else {
            return null;
        }

        return {
            conceptionDate,
            conceptionRange: [
                new Date(conceptionDate.getTime() - 3 * 24 * 60 * 60 * 1000),
                new Date(conceptionDate.getTime() + 3 * 24 * 60 * 60 * 1000)
            ]
        };
    };

    CalculatorLogic.calculateGrade = function(grades) {
        let totalWeight = 0;
        let totalWeightedScore = 0;
        grades.forEach(g => {
            const score = parseFloat(g.score);
            const weight = parseFloat(g.weight);
            if (!isNaN(score) && !isNaN(weight)) {
                totalWeightedScore += score * (weight / 100);
                totalWeight += weight;
            }
        });
        return {
            average: totalWeight === 0 ? 0 : (totalWeightedScore / (totalWeight / 100)),
            totalWeight
        };
    };

    CalculatorLogic.calculateTime = function(h1, m1, s1, h2, m2, s2, op = '+') {
        const t1 = h1 * 3600 + m1 * 60 + s1;
        const t2 = h2 * 3600 + m2 * 60 + s2;
        let res = op === '+' ? t1 + t2 : t1 - t2;
        
        const h = Math.floor(Math.abs(res) / 3600);
        const m = Math.floor((Math.abs(res) % 3600) / 60);
        const s = Math.abs(res) % 60;
        
        return {
            hours: h,
            minutes: m,
            seconds: s,
            totalSeconds: res,
            negative: res < 0
        };
    };

    CalculatorLogic.calculateAutoLoan = function(price, termMonths, rate, tax) {
        const taxedPrice = price * (1 + tax / 100);
        const r = (rate / 100) / 12;
        const n = termMonths;
        let m = (r === 0) ? taxedPrice / n : taxedPrice * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        return { monthly: m, totalCost: m * n };
    };

    CalculatorLogic.calculateBoatLoan = function(price, years, months, rate, down, tradeIn, tax, fees) {
        const principal = price + tax + fees - down - tradeIn;
        const r = (rate / 100) / 12;
        const n = (years * 12) + months;
        let m = (r === 0) ? principal / n : principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        return { 
            monthly: m, 
            totalPayment: m * n,
            totalInterest: (m * n) - principal,
            principal: principal
        };
    };

    CalculatorLogic.calculateInterest = function(p, r, t, frequency = 1) {
        // frequency: 1 for annually, 12 for monthly, 4 for quarterly, etc.
        const amount = p * Math.pow(1 + (r / 100) / frequency, t * frequency);
        return { total: amount, interest: amount - p };
    };

    CalculatorLogic.calculateSimpleInterest = function(p, r, t) {
        const interest = p * (r / 100) * t;
        return {
            interest: interest,
            total: p + interest
        };
    };

    CalculatorLogic.calculateCD = function(p, tMonths, rPct, compoundingFreq, taxPct) {
        const tYears = tMonths / 12;
        const r = rPct / 100;
        const n = compoundingFreq;
        const amount = p * Math.pow(1 + r/n, n * tYears);
        const interest = amount - p;
        const tax = interest * (taxPct / 100);
        return {
            total: amount,
            interest: interest,
            tax: tax,
            netInterest: interest - tax,
            netTotal: amount - tax
        };
    };

    CalculatorLogic.calculateDiscount = function(price, discountPct) {
        const savings = price * (discountPct / 100);
        return {
            savings: savings,
            finalPrice: price - savings
        };
    };

    CalculatorLogic.calculateInterestRate = function(p, a, t, frequency = 1) {
        // r = n * ((A/P)^(1/nt) - 1)
        const r = frequency * (Math.pow(a / p, 1 / (t * frequency)) - 1);
        return r * 100; // Return as percentage
    };

    CalculatorLogic.calculateInvestment = function(p, t, rPct, c, f) {
        const r = rPct / 100;
        const n = 12; // Monthly compounding
        const ratePerPeriod = r / n;
        const totalPeriods = t * n;
        const contribPerPeriod = (f === 12) ? c : (c / 12);

        let totalValue = p * Math.pow(1 + ratePerPeriod, totalPeriods);
        if (ratePerPeriod === 0) {
            totalValue += contribPerPeriod * totalPeriods;
        } else {
            totalValue += contribPerPeriod * (Math.pow(1 + ratePerPeriod, totalPeriods) - 1) / ratePerPeriod;
        }

        const totalPrincipal = p + (contribPerPeriod * totalPeriods);
        return {
            totalValue,
            totalPrincipal,
            totalInterest: totalValue - totalPrincipal
        };
    };

    CalculatorLogic.calculateSalary = function(amount, per, hoursPerWeek, daysPerWeek, holidays, vacation) {
        let annualUnadjusted = 0;
        const totalNonWorkingDays = parseFloat(holidays) + parseFloat(vacation);
        const workingDaysPerYear = 260; // Standard weekdays

        switch(per) {
            case 'hour': annualUnadjusted = amount * hoursPerWeek * 52; break;
            case 'day': annualUnadjusted = amount * daysPerWeek * 52; break;
            case 'week': annualUnadjusted = amount * 52; break;
            case 'bi-week': annualUnadjusted = amount * 26; break;
            case 'semi-month': annualUnadjusted = amount * 24; break;
            case 'month': annualUnadjusted = amount * 12; break;
            case 'quarter': annualUnadjusted = amount * 4; break;
            case 'year': annualUnadjusted = amount; break;
        }

        const hourlyRate = annualUnadjusted / (hoursPerWeek * 52);
        const annualAdjusted = hourlyRate * (hoursPerWeek / (daysPerWeek || 5)) * (workingDaysPerYear - totalNonWorkingDays);

        const convert = (annual) => ({
            year: annual,
            quarter: annual / 4,
            month: annual / 12,
            biweek: annual / 26,
            week: annual / 52,
            day: annual / (workingDaysPerYear || 260),
            hour: annual / (52 * hoursPerWeek)
        });

        return {
            unadjusted: convert(annualUnadjusted),
            adjusted: convert(annualAdjusted)
        };
    };

    CalculatorLogic.calculateSalesTax = function(before, rate, after) {
        if (before && rate) {
            const tax = before * (rate / 100);
            return { after: before + tax, tax: tax };
        } else if (after && rate) {
            const beforeCalc = after / (1 + (rate / 100));
            return { before: beforeCalc, tax: after - beforeCalc };
        } else if (before && after) {
            const rateCalc = ((after - before) / before) * 100;
            return { rate: rateCalc, tax: after - before };
        }
        return null;
    };

    CalculatorLogic.calculateROI = function(invested, returned, years) {
        const profit = returned - invested;
        const roi = (profit / invested) * 100;
        let annualizedROI = null;
        if (years && years > 0) {
            annualizedROI = (Math.pow(returned / invested, 1 / years) - 1) * 100;
        }
        return { profit, roi, annualizedROI };
    };

    CalculatorLogic.calculateMargin = function(cost, revenue) {
        const profit = revenue - cost;
        const margin = (profit / revenue) * 100;
        const markup = (profit / cost) * 100;
        return { profit, margin, markup };
    };

    CalculatorLogic.calculatePercentError = function(experimental, theoretical) {
        const error = Math.abs((experimental - theoretical) / theoretical) * 100;
        return error;
    };

    CalculatorLogic.calculateArea = function(shape, p1, p2, p3) {
        switch(shape) {
            case 'rectangle': return p1 * p2;
            case 'circle': return Math.PI * p1 * p1;
            case 'triangle': return 0.5 * p1 * p2;
            case 'trapezoid': return 0.5 * (p1 + p2) * p3;
            case 'ellipse': return Math.PI * p1 * p2;
            case 'sector': return 0.5 * p1 * p1 * (p2 * Math.PI / 180);
            default: return null;
        }
    };

    CalculatorLogic.calculateCircle = function(val, type = 'radius') {
        let r;
        if (type === 'radius') r = val;
        else if (type === 'diameter') r = val / 2;
        else if (type === 'circumference') r = val / (2 * Math.PI);
        else if (type === 'area') r = Math.sqrt(val / Math.PI);
        else return null;

        return {
            radius: r,
            diameter: r * 2,
            circumference: 2 * Math.PI * r,
            area: Math.PI * r * r
        };
    };

    CalculatorLogic.calculateVolume = function(shape, p1, p2, p3) {
        switch(shape) {
            case 'cube': return Math.pow(p1, 3);
            case 'rect_tank': return p1 * p2 * p3;
            case 'cylinder': return Math.PI * Math.pow(p1, 2) * p2;
            case 'sphere': return (4/3) * Math.PI * Math.pow(p1, 3);
            case 'cone': return (1/3) * Math.PI * Math.pow(p1, 2) * p2;
            case 'pyramid': return (1/3) * p1 * p2 * p3; // p1, p2 are base sides, p3 is height
            default: return null;
        }
    };

    CalculatorLogic.calculateZScore = function(value, mean, stdDev) {
        if (stdDev === 0) return null;
        return (value - mean) / stdDev;
    };

    // --- Health ---
    CalculatorLogic.calculateBSA = function(weightKg, heightCm) {
        const duBois = 0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
        const mosteller = Math.sqrt((weightKg * heightCm) / 3600);
        const haycock = 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);
        const gehanGeorge = 0.0235 * Math.pow(weightKg, 0.51456) * Math.pow(heightCm, 0.42246);
        const boyd = 0.03330 * Math.pow(weightKg, 0.6157 - 0.0188 * Math.log10(weightKg)) * Math.pow(heightCm, 0.3);
        
        return {
            duBois,
            mosteller,
            haycock,
            gehanGeorge,
            boyd
        };
    };

    CalculatorLogic.calculateBodyType = function(bust, waist, highHip, hip) {
        let bodyType = "Unknown";
        const waistHipRatio = waist / hip;

        if ((bust - hip) <= 1 && (hip - bust) < 3.6 && ((bust - waist) >= 9 || (hip - waist) >= 10)) {
            bodyType = "Hourglass";
        } else if ((hip - bust) >= 3.6 && (hip - bust) < 10 && (hip - waist) >= 9 && (highHip / waist) < 1.193) {
            bodyType = "Bottom Hourglass";
        } else if ((bust - hip) > 1 && (bust - hip) < 10 && (bust - waist) >= 9) {
            bodyType = "Top Hourglass";
        } else if ((hip - bust) > 2 && (hip - waist) >= 7 && (highHip / waist) >= 1.193) {
            bodyType = "Spoon";
        } else if ((hip - bust) >= 3.6 && (hip - waist) < 9) {
            bodyType = "Triangle";
        } else if ((bust - hip) >= 3.6 && (bust - waist) < 9) {
            bodyType = "Inverted Triangle";
        } else if ((hip - bust) < 3.6 && (bust - hip) < 3.6 && (bust - waist) < 9 && (hip - waist) < 10) {
            bodyType = "Rectangle";
        }

        return { bodyType, waistHipRatio };
    };

    CalculatorLogic.calculateBond = function(faceValue, couponRate, years, yieldRate, frequency) {
        const n = years * frequency;
        const r = (yieldRate / 100) / frequency;
        const c = (couponRate / 100 * faceValue) / frequency;
        
        let price;
        if (r === 0) {
            price = c * n + faceValue;
        } else {
            price = c * (1 - Math.pow(1 + r, -n)) / r + faceValue / Math.pow(1 + r, n);
        }
        
        return {
            price: price,
            annualPayment: c * frequency,
            totalPayment: c * n + faceValue,
            currentYield: (c * frequency) / price * 100
        };
    };

    CalculatorLogic.calculateBraSize = function(bust, band, unit = 'in') {
        const diff = bust - band;
        let usCup = "AA";
        let ukCup = "AA";
        let euCup = "AA";

        if (unit === 'in') {
            const cupsUS = ["AA", "A", "B", "C", "D", "DD/E", "DDD/F", "G", "H", "I", "J", "K", "L", "M", "N"];
            const cupsUK = ["AA", "A", "B", "C", "D", "DD", "E", "F", "FF", "G", "GG", "H", "HH", "J", "JJ"];
            const idx = Math.max(0, Math.min(cupsUS.length - 1, Math.floor(diff)));
            usCup = cupsUS[idx];
            ukCup = cupsUK[idx];
            
            // For EU in inches, convert to cm
            const diffCm = diff * 2.54;
            const euIdx = Math.max(0, Math.min(11, Math.floor((diffCm - 10) / 2)));
            const cupsEU = ["AA", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"];
            euCup = cupsEU[euIdx];
            
            return {
                band: Math.round(band),
                us: Math.round(band) + usCup,
                uk: Math.round(band) + ukCup,
                eu: Math.round(band * 2.54 / 5) * 5 + euCup // EU bands are usually rounded to nearest 5
            };
        } else {
            // unit === 'cm'
            const diffCm = diff;
            const euIdx = Math.max(0, Math.min(11, Math.floor((diffCm - 10) / 2)));
            if (diffCm < 10) euCup = "AA";
            else {
                const cupsEU = ["AA", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"];
                euCup = cupsEU[euIdx];
            }

            const diffIn = diffCm / 2.54;
            const cupsUS = ["AA", "A", "B", "C", "D", "DD/E", "DDD/F", "G", "H", "I", "J", "K", "L", "M", "N"];
            const usIdx = Math.max(0, Math.min(cupsUS.length - 1, Math.floor(diffIn)));
            usCup = cupsUS[usIdx];

            return {
                band: Math.round(band / 5) * 5,
                us: Math.round(band / 2.54) + usCup,
                eu: Math.round(band / 5) * 5 + euCup
            };
        }
    };

    CalculatorLogic.calculateBMI = function(feet, inches, lbs) {
        const totalInches = (feet * 12) + inches;
        const bmi = (703 * lbs) / (totalInches * totalInches);
        let status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
        return { bmi, status };
    };

    CalculatorLogic.calculateBMIMetric = function(cm, kg) {
        const heightM = cm / 100;
        const bmi = kg / (heightM * heightM);
        let status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
        return { bmi, status };
    };

    CalculatorLogic.calculateBodyFat = function(waist, neck, feet, inches) {
        const hInches = (feet * 12) + inches;
        const bf = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(hInches) + 36.76;
        return bf;
    };

    CalculatorLogic.calculatePace = function(timeSeconds, distance, unit = 'miles') {
        const paceSeconds = timeSeconds / distance;
        const paceMin = Math.floor(paceSeconds / 60);
        const paceSec = Math.round(paceSeconds % 60);
        return {
            paceMin,
            paceSec,
            totalTimeSeconds: timeSeconds,
            distance,
            unit
        };
    };

    /**
     * Calorie Calculator Logic (Mifflin-St Jeor)
     * @param {number} age
     * @param {string} gender - 'm' or 'f'
     * @param {number} feet
     * @param {number} inches
     * @param {number} lbs
     * @param {number} activity - Multiplier (1.2 to 1.9)
     */
    CalculatorLogic.calculateCalories = function(age, gender, feet, inches, lbs, activity = 1.2) {
        const wKg = lbs * 0.453592;
        const hCm = ((feet * 12) + inches) * 2.54;
        let bmr = (10 * wKg) + (6.25 * hCm) - (5 * age) + (gender === 'm' ? 5 : -161);
        return { 
            bmr: bmr, 
            maintenance: bmr * activity 
        };
    };

    /**
     * Carbohydrate Calculator Logic
     */
    CalculatorLogic.calculateCarbohydrate = function(age, gender, feet, inches, lbs, activity = 1.2) {
        const calResult = CalculatorLogic.calculateCalories(age, gender, feet, inches, lbs, activity);
        const maintenance = calResult.maintenance;
        
        // Carb recommendations usually 45-65% of calories
        // 1g carb = 4 calories
        return {
            maintenance: maintenance,
            carb45: (maintenance * 0.45) / 4,
            carb55: (maintenance * 0.55) / 4,
            carb65: (maintenance * 0.65) / 4
        };
    };

    CalculatorLogic.calculateBAC = function(gender, weightLbs, alcoholGrams, timeHours) {
        const r = gender === 'm' ? 0.68 : 0.55;
        const weightGrams = weightLbs * 453.592;
        let bac = (alcoholGrams / (weightGrams * r)) * 100;
        bac -= timeHours * 0.015;
        return Math.max(0, bac);
    };

    CalculatorLogic.calculateIdealWeight = function(gender, feet, inches) {
        const totalInches = (feet * 12) + inches;
        const inchesOver5ft = Math.max(0, totalInches - 60);
        
        const devine = (gender === 'm' ? 50.0 : 45.5) + (2.3 * inchesOver5ft);
        const robinson = (gender === 'm' ? 52.0 : 49.0) + (1.9 * inchesOver5ft);
        const miller = (gender === 'm' ? 56.2 : 53.1) + (1.41 * inchesOver5ft);
        const hamwi = (gender === 'm' ? 48.0 : 45.5) + (2.7 * inchesOver5ft);

        return {
            devine,
            robinson,
            miller,
            hamwi
        };
    };

    // --- Math ---
    CalculatorLogic.calculateFraction = function(n1, d1, n2, d2, operator) {
        let resN, resD;
        switch(operator) {
            case '+': resN = (n1 * d2) + (n2 * d1); resD = d1 * d2; break;
            case '-': resN = (n1 * d2) - (n2 * d1); resD = d1 * d2; break;
            case '*': resN = n1 * n2; resD = d1 * d2; break;
            case '/': resN = n1 * d2; resD = d1 * n2; break;
        }
        const gcd = (a, b) => b ? gcd(b, a % b) : a;
        const common = Math.abs(gcd(resN, resD));
        return { n: resN / common, d: resD / common, decimal: resN / resD };
    };

    CalculatorLogic.randomInt = function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    CalculatorLogic.calculateStandardDeviation = function(numbers) {
        if (!numbers || numbers.length === 0) return null;
        const n = numbers.length;
        const mean = numbers.reduce((a, b) => a + b) / n;
        const variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
        const sampleVariance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1);
        return {
            mean: mean,
            variance: variance,
            stdDev: Math.sqrt(variance),
            sampleStdDev: Math.sqrt(sampleVariance),
            count: n,
            sum: numbers.reduce((a, b) => a + b)
        };
    };

    CalculatorLogic.calculateStatistics = function(numbers) {
        if (!numbers || numbers.length === 0) return null;
        const n = numbers.length;
        const sorted = [...numbers].sort((a, b) => a - b);
        const sum = numbers.reduce((a, b) => a + b, 0);
        const mean = sum / n;
        
        // Median
        const mid = Math.floor(n / 2);
        const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
        
        // Mode
        const counts = {};
        numbers.forEach(x => counts[x] = (counts[x] || 0) + 1);
        let maxCount = 0;
        let modes = [];
        for (const x in counts) {
            if (counts[x] > maxCount) {
                maxCount = counts[x];
                modes = [parseFloat(x)];
            } else if (counts[x] === maxCount) {
                modes.push(parseFloat(x));
            }
        }
        if (modes.length === n) modes = ["None"]; // Or all are modes? Usually if all occur once, some say no mode.

        // Range
        const range = sorted[n - 1] - sorted[0];

        return {
            mean,
            median,
            mode: modes,
            range,
            count: n,
            sum,
            min: sorted[0],
            max: sorted[n - 1]
        };
    };

    CalculatorLogic.percentOf = function(p, v) { return (p / 100) * v; };
    CalculatorLogic.percentWhat = function(v1, v2) { return (v1 / v2) * 100; };

    CalculatorLogic.calculatePercentChange = function(v1, v2) {
        if (v1 === 0) return null;
        const change = ((v2 - v1) / v1) * 100;
        return change;
    };

    CalculatorLogic.calculatePercentDifference = function(v1, v2) {
        const avg = (v1 + v2) / 2;
        if (avg === 0) return 0;
        return (Math.abs(v1 - v2) / avg) * 100;
    };

    CalculatorLogic.calculateTriangle = function(a, b, c, mode = 'sss') {
        if (mode === 'sss') {
            if (a + b <= c || a + c <= b || b + c <= a) return null;
            const s = (a + b + c) / 2;
            const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
            const A = Math.acos((b*b + c*c - a*a) / (2*b*c)) * (180/Math.PI);
            const B = Math.acos((a*a + c*c - b*b) / (2*a*c)) * (180/Math.PI);
            const C = 180 - A - B;
            return { area, perimeter: a+b+c, angles: [A, B, C] };
        }
        return null;
    };

    // --- Other ---
    CalculatorLogic.calculateAge = function(dobStr, targetDateStr) {
        const dob = new Date(dobStr);
        const target = new Date(targetDateStr);
        if (isNaN(dob.getTime()) || isNaN(target.getTime())) return "Invalid Date";
        let diff = target - dob;
        if (diff < 0) return "Date of birth cannot be later";
        const ageDate = new Date(diff);
        return `${Math.abs(ageDate.getUTCFullYear() - 1970)} years ${ageDate.getUTCMonth()} months ${ageDate.getUTCDate() - 1} days`;
    };

    CalculatorLogic.calculateDateInterval = function(d1Str, d2Str, includeEnd) {
        const d1 = new Date(d1Str);
        const d2 = new Date(d2Str);
        if (isNaN(d1) || isNaN(d2)) return null;
        
        let diff = Math.abs(d2 - d1);
        if (includeEnd) diff += 86400000;
        
        const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        const years = Math.floor(totalDays / 365.25);
        const months = Math.floor((totalDays % 365.25) / 30.44);
        const days = Math.floor((totalDays % 365.25) % 30.44);

        return { totalDays, years, months, days };
    };

    CalculatorLogic.calculateDayOfWeek = function(dateStr) {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return null;
        
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const dayName = days[date.getDay()];
        
        const year = date.getFullYear();
        const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
        
        const start = new Date(date.getFullYear(), 0, 0);
        const diff = date - start;
        const oneDay = 1000 * 60 * 60 * 24;
        const dayOfYear = Math.floor(diff / oneDay);
        
        const end = new Date(date.getFullYear(), 11, 31);
        const diffEnd = end - date;
        const daysRemaining = Math.floor(diffEnd / oneDay);

        return {
            dayName,
            isLeapYear,
            dayOfYear,
            daysRemaining,
            year
        };
    };

    CalculatorLogic.addSubtractDate = function(startDateStr, years, months, weeks, days, op = 'add') {
        const date = new Date(startDateStr);
        if (isNaN(date)) return null;
        
        const sign = op === 'add' ? 1 : -1;
        
        date.setFullYear(date.getFullYear() + (years * sign));
        date.setMonth(date.getMonth() + (months * sign));
        date.setDate(date.getDate() + (weeks * 7 * sign) + (days * sign));
        
        return date;
    };

    CalculatorLogic.calculateGPA = function(courses) {
        const gradePoints = {
            'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
            'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
        };
        let totalPoints = 0;
        let totalCredits = 0;
        courses.forEach(c => {
            const pts = gradePoints[c.grade.toUpperCase()] || 0;
            totalPoints += pts * parseFloat(c.credits);
            totalCredits += parseFloat(c.credits);
        });
        return totalCredits === 0 ? 0 : totalPoints / totalCredits;
    };

    CalculatorLogic.calculateConcrete = function(length, width, thickness) {
        const tFt = thickness / 12;
        const volumeFt3 = length * width * tFt;
        const volumeYd3 = volumeFt3 / 27;
        const bags80lb = volumeFt3 / 0.6;
        const bags60lb = volumeFt3 / 0.45;
        return {
            volumeFt3,
            volumeYd3,
            bags80lb: Math.ceil(bags80lb),
            bags60lb: Math.ceil(bags60lb)
        };
    };

    CalculatorLogic.calculateHours = function(h1, m1, p1, h2, m2, p2) {
        let startH = (parseInt(h1) % 12) + (p1.toLowerCase() === 'pm' ? 12 : 0);
        let endH = (parseInt(h2) % 12) + (p2.toLowerCase() === 'pm' ? 12 : 0);
        
        let startMins = startH * 60 + parseInt(m1);
        let endMins = endH * 60 + parseInt(m2);
        
        let diff = endMins - startMins;
        if (diff < 0) diff += 24 * 60; 
        
        return {
            hours: Math.floor(diff / 60),
            minutes: diff % 60,
            totalHours: diff / 60
        };
    };

    CalculatorLogic.calculateSubnet = function(ip, mask) {
        const ipToLong = (ip) => ip.split('.').reduce((acc, octet) => (acc * 256) + parseInt(octet, 10), 0);
        const longToIp = (long) => [
            (long >>> 24) & 0xFF,
            (long >>> 16) & 0xFF,
            (long >>> 8) & 0xFF,
            long & 0xFF
        ].join('.');
        
        let maskLong;
        if (mask.toString().includes('.')) {
            maskLong = ipToLong(mask);
        } else {
            maskLong = (0xFFFFFFFF << (32 - parseInt(mask, 10))) >>> 0;
        }
        
        const ipLong = ipToLong(ip);
        const networkLong = (ipLong & maskLong) >>> 0;
        const broadcastLong = (networkLong | (~maskLong)) >>> 0;
        const numHosts = (broadcastLong - networkLong) > 1 ? (broadcastLong - networkLong - 1) : 0;
        
        return {
            network: longToIp(networkLong),
            broadcast: longToIp(broadcastLong),
            mask: longToIp(maskLong),
            firstHost: numHosts > 0 ? longToIp(networkLong + 1) : "N/A",
            lastHost: numHosts > 0 ? longToIp(broadcastLong - 1) : "N/A",
            numHosts: numHosts
        };
    };

    CalculatorLogic.generatePassword = function(length, upper, lower, numbers, symbols) {
        const uppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowers = "abcdefghijklmnopqrstuvwxyz";
        const nums = "0123456789";
        const syms = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
        
        let charset = "";
        if (upper) charset += uppers;
        if (lower) charset += lowers;
        if (numbers) charset += nums;
        if (symbols) charset += syms;
        
        if (charset === "") return "";
        
        let retVal = "";
        for (let i = 0; i < length; ++i) {
            retVal += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        return retVal;
    };

    CalculatorLogic.convertUnits = function(value, from, to, type) {
        const conversions = {
            length: {
                meter: 1,
                kilometer: 1000,
                centimeter: 0.01,
                millimeter: 0.001,
                mile: 1609.344,
                yard: 0.9144,
                foot: 0.3048,
                inch: 0.0254
            },
            weight: {
                kilogram: 1,
                gram: 0.001,
                milligram: 0.000001,
                pound: 0.453592,
                ounce: 0.0283495
            },
            temperature: {
                // Special case handled in function
            }
        };

        if (type === 'temperature') {
            let celsius;
            if (from === 'celsius') celsius = value;
            else if (from === 'fahrenheit') celsius = (value - 32) * 5/9;
            else if (from === 'kelvin') celsius = value - 273.15;

            if (to === 'celsius') return celsius;
            else if (to === 'fahrenheit') return (celsius * 9/5) + 32;
            else if (to === 'kelvin') return celsius + 273.15;
            return null;
        }
        
        if (!conversions[type] || !conversions[type][from] || !conversions[type][to]) return null;
        const baseValue = value * conversions[type][from];
        return baseValue / conversions[type][to];
    };

    CalculatorLogic.calculateSavings = function(p, t, rPct, c, taxPct = 0, inflationPct = 0) {
        const months = t * 12;
        const monthlyRate = (rPct / 100) / 12;
        const taxFactor = taxPct / 100;
        const monthlyInflation = (inflationPct / 100) / 12;

        let balance = p;
        let totalPrincipal = p;
        
        for (let i = 1; i <= months; i++) {
            const interest = balance * monthlyRate;
            const taxedInterest = interest * (1 - taxFactor);
            balance += taxedInterest + c;
            totalPrincipal += c;
        }

        const realValue = balance / Math.pow(1 + monthlyInflation, months);

        return {
            totalValue: balance,
            totalPrincipal: totalPrincipal,
            totalInterest: balance - totalPrincipal,
            realValue: realValue
        };
    };

    CalculatorLogic.calculateVAT = function(amount, rate, type = 'add') {
        if (type === 'add') {
            const vat = amount * (rate / 100);
            return {
                net: amount,
                vat: vat,
                gross: amount + vat
            };
        } else {
            const net = amount / (1 + (rate / 100));
            return {
                net: net,
                vat: amount - net,
                gross: amount
            };
        }
    };

    CalculatorLogic.calculateTip = function(bill, tipPct, people) {
        const tipAmount = bill * (tipPct / 100);
        const total = bill + tipAmount;
        const tipPerPerson = tipAmount / people;
        const totalPerPerson = total / people;

        return {
            tipAmount,
            total,
            tipPerPerson,
            totalPerPerson
        };
    };

    CalculatorLogic.calculateMortgagePayoff = function(price, down, rate, termYears, extraMonthly) {
        const standard = CalculatorLogic.calculateMortgageAdvanced(price, down, rate, termYears, 0);
        const accelerated = CalculatorLogic.calculateMortgageAdvanced(price, down, rate, termYears, extraMonthly);
        
        return {
            standard: standard,
            accelerated: accelerated,
            savings: {
                interest: standard.totalInterest - accelerated.totalInterest,
                months: standard.monthsTaken - accelerated.monthsTaken,
                years: (standard.monthsTaken - accelerated.monthsTaken) / 12
            }
        };
    };

    CalculatorLogic.calculateCompoundInterest = function(p, t, rPct, c, cFreq, iFreq) {
        const r = rPct / 100;
        const n = iFreq; // Compounding frequency (e.g., 12 for monthly)
        const tTotal = t; 
        const nt = n * tTotal;
        
        // Future value of principal
        let fvPrincipal = p * Math.pow(1 + r/n, nt);
        
        // Future value of annuity (contributions)
        // PMT * (((1 + r/n)^(nt) - 1) / (r/n))
        // Note: This assumes contribution frequency matches compounding for simplicity, 
        // but calculator.net handles them separately. Let's stick to a common model.
        let fvAnnuity = 0;
        const pmt = c;
        const pmtFreq = cFreq;
        const totalPmts = t * pmtFreq;
        
        // If interest is compounded more/less frequently than contributions, it gets complex.
        // Let's use a step-by-step approach for accuracy.
        let balance = p;
        const months = t * 12;
        const monthlyRate = r / 12; // Approximate if not monthly
        
        // Standard formula for equal frequencies:
        if (cFreq === iFreq) {
            const ratePerPeriod = r / iFreq;
            const periods = t * iFreq;
            fvAnnuity = ratePerPeriod === 0 ? pmt * periods : pmt * (Math.pow(1 + ratePerPeriod, periods) - 1) / ratePerPeriod;
            balance = fvPrincipal + fvAnnuity;
        } else {
            // Step-by-step monthly simulation
            for (let m = 1; m <= months; m++) {
                // Add contribution
                if (12 / cFreq === 1 || m % (12 / cFreq) === 0) {
                    balance += pmt;
                }
                // Add interest (simplified to monthly for this simulation)
                // In reality, interest is added based on iFreq.
                if (12 / iFreq === 1 || m % (12 / iFreq) === 0) {
                    const periodsInYear = iFreq;
                    const periodRate = r / periodsInYear;
                    balance *= (1 + periodRate);
                }
            }
        }

        const totalContributions = pmt * totalPmts;
        const totalPrincipal = p + totalContributions;
        
        return {
            totalValue: balance,
            totalPrincipal: totalPrincipal,
            totalInterest: balance - totalPrincipal
        };
    };

    CalculatorLogic.calculateTVM = function(n, i, pv, pmt, fv, solveFor, type = 0) {
        const r = i / 100 / 12;
        const q = (type === 0) ? 0 : 1;
        
        if (solveFor === 'fv') {
            // FV = -PV*(1+r)^n - PMT*(1+r*q)*((1+r)^n - 1)/r
            let res;
            if (r === 0) res = -pv - pmt * n;
            else res = -pv * Math.pow(1 + r, n) - pmt * (1 + r * q) * (Math.pow(1 + r, n) - 1) / r;
            return res;
        } else if (solveFor === 'pv') {
            // PV = (-FV - PMT*(1+r*q)*((1+r)^n - 1)/r) / (1+r)^n
            let res;
            if (r === 0) res = -fv - pmt * n;
            else res = (-fv - pmt * (1 + r * q) * (Math.pow(1 + r, n) - 1) / r) / Math.pow(1 + r, n);
            return res;
        } else if (solveFor === 'pmt') {
            // PMT = (-FV - PV*(1+r)^n) / ((1+r*q)*((1+r)^n - 1)/r)
            let res;
            if (r === 0) res = (-fv - pv) / n;
            else res = (-fv - pv * Math.pow(1 + r, n)) / ((1 + r * q) * (Math.pow(1 + r, n) - 1) / r);
            return res;
        } else if (solveFor === 'n') {
            // n = log((-FV*r + PMT*(1+r*q)) / (PV*r + PMT*(1+r*q))) / log(1+r)
            if (r === 0) return (-fv - pv) / pmt;
            const num = -fv * r + pmt * (1 + r * q);
            const den = pv * r + pmt * (1 + r * q);
            return Math.log(num / den) / Math.log(1 + r);
        } else if (solveFor === 'i') {
            // Newton's method to solve for i
            let rate = 0.1; // Initial guess 10%
            const maxIter = 100;
            const precision = 1e-10;
            
            for (let j = 0; j < maxIter; j++) {
                const r = rate / 12;
                const f = pv * Math.pow(1 + r, n) + pmt * (1 + r * q) * (Math.pow(1 + r, n) - 1) / r + fv;
                const df = n * pv * Math.pow(1 + r, n - 1) / 12 + 
                           pmt * ( ( (1+r*q)*n*Math.pow(1+r, n-1)/12 + q*(Math.pow(1+r,n)-1) ) * r/12 - (1+r*q)*(Math.pow(1+r,n)-1)/144 ) / Math.pow(r/12, 2);
                
                const newRate = rate - f / df;
                if (Math.abs(newRate - rate) < precision) return newRate * 100;
                rate = newRate;
            }
            return rate * 100;
        }
        return null;
    };

    CalculatorLogic.calculateRentVsBuy = function(params) {
        const stayYears = parseFloat(params.stayYears) || 7;
        const homePrice = parseFloat(params.homePrice) || 400000;
        const downPayment = parseFloat(params.downPayment) || 80000;
        const interestRate = parseFloat(params.interestRate) || 3.5;
        const loanTerm = parseFloat(params.loanTerm) || 30;
        const propertyTaxRate = parseFloat(params.propertyTaxRate) || 1.2;
        const maintenanceRate = parseFloat(params.maintenanceRate) || 1.0;
        const homeInsurance = parseFloat(params.homeInsurance) || 1200;
        const appreciationRate = parseFloat(params.appreciationRate) || 3.0;
        const buyingClosingCosts = parseFloat(params.buyingClosingCosts) || 2.0;
        const sellingClosingCosts = parseFloat(params.sellingClosingCosts) || 6.0;
        
        const monthlyRent = parseFloat(params.monthlyRent) || 2000;
        const rentInsurance = parseFloat(params.rentInsurance) || 15;
        const rentInflationRate = parseFloat(params.rentInflationRate) || 2.0;
        const investmentReturnRate = parseFloat(params.investmentReturnRate) || 5.0;

        let buyTotalOut = downPayment + homePrice * (buyingClosingCosts / 100);
        let rentTotalOut = 0;
        
        const monthlyInterestRate = (interestRate / 100) / 12;
        const totalMonths = loanTerm * 12;
        const mortgagePayment = (monthlyInterestRate === 0) 
            ? (homePrice - downPayment) / totalMonths 
            : (homePrice - downPayment) * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) / (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);

        let currentHomePrice = homePrice;
        let currentRent = monthlyRent;
        let mortgageBalance = homePrice - downPayment;
        let investedDownPayment = downPayment + homePrice * (buyingClosingCosts / 100);
        
        const stayMonths = stayYears * 12;
        for (let m = 1; m <= stayMonths; m++) {
            // Buying recurring costs
            const interestPaid = mortgageBalance * monthlyInterestRate;
            const principalPaid = mortgagePayment - interestPaid;
            mortgageBalance -= principalPaid;
            
            const monthlyPropertyTax = (currentHomePrice * (propertyTaxRate / 100)) / 12;
            const monthlyMaintenance = (currentHomePrice * (maintenanceRate / 100)) / 12;
            const monthlyInsurance = homeInsurance / 12;
            
            buyTotalOut += mortgagePayment + monthlyPropertyTax + monthlyMaintenance + monthlyInsurance;

            // Renting recurring costs
            rentTotalOut += currentRent + rentInsurance;

            // Opportunity cost: Investment growth
            investedDownPayment *= (1 + (investmentReturnRate / 100) / 12);

            if (m % 12 === 0) {
                currentHomePrice *= (1 + appreciationRate / 100);
                currentRent *= (1 + rentInflationRate / 100);
            }
        }

        const finalEquity = currentHomePrice - mortgageBalance - (currentHomePrice * sellingClosingCosts / 100);
        const buyNetCost = buyTotalOut - finalEquity;
        const rentNetCost = rentTotalOut + (investedDownPayment - (downPayment + homePrice * (buyingClosingCosts / 100)));

        return {
            buyNetCost,
            rentNetCost,
            difference: Math.abs(buyNetCost - rentNetCost),
            better: buyNetCost < rentNetCost ? 'Buy' : 'Rent',
            finalHomeValue: currentHomePrice,
            finalMortgageBalance: mortgageBalance,
            finalEquity
        };
    };

    CalculatorLogic.calculateHouseAffordability = function(annualIncome, downPayment, monthlyDebts, interestRate, loanTerm, propertyTaxAnnual, insuranceAnnual) {
        const monthlyIncome = annualIncome / 12;
        const dtiLimit = 0.36; 
        
        const maxMonthlyPIPlusTaxes = monthlyIncome * dtiLimit - monthlyDebts;
        const monthlyTax = propertyTaxAnnual / 12;
        const monthlyInsurance = insuranceAnnual / 12;
        
        const maxMonthlyPI = maxMonthlyPIPlusTaxes - monthlyTax - monthlyInsurance;
        
        if (maxMonthlyPI <= 0) return { affordablePrice: downPayment, error: "Monthly debts and taxes exceed affordable limit." };

        const r = (interestRate / 100) / 12;
        const n = loanTerm * 12;
        
        let principal;
        if (r === 0) {
            principal = maxMonthlyPI * n;
        } else {
            principal = maxMonthlyPI / ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
        }
        
        return {
            affordablePrice: principal + downPayment,
            maxMonthlyPI: maxMonthlyPI,
            totalMonthlyPayment: maxMonthlyPIPlusTaxes
        };
    };

    CalculatorLogic.calculateDTI = function(annualIncome, monthlyHousing, carLoan, studentLoan, creditCard, otherDebts) {
        const monthlyGrossIncome = annualIncome / 12;
        if (monthlyGrossIncome <= 0) return { error: "Income must be greater than zero." };

        const totalDebt = monthlyHousing + carLoan + studentLoan + creditCard + otherDebts;
        
        return {
            frontEndDTI: (monthlyHousing / monthlyGrossIncome) * 100,
            backEndDTI: (totalDebt / monthlyGrossIncome) * 100,
            totalMonthlyDebt: totalDebt,
            monthlyGrossIncome: monthlyGrossIncome
        };
    };

    CalculatorLogic.calculateRefinance = function(currentBalance, currentRate, remainingYears, newRate, newTermYears, refinanceCosts) {
        const rCurrent = (currentRate / 100) / 12;
        const nCurrent = remainingYears * 12;
        const currentMonthlyPI = (rCurrent === 0) ? currentBalance / nCurrent : currentBalance * (rCurrent * Math.pow(1 + rCurrent, nCurrent)) / (Math.pow(1 + rCurrent, nCurrent) - 1);
        const currentTotalInterest = (currentMonthlyPI * nCurrent) - currentBalance;

        const rNew = (newRate / 100) / 12;
        const nNew = newTermYears * 12;
        const newMonthlyPI = (rNew === 0) ? currentBalance / nNew : currentBalance * (rNew * Math.pow(1 + rNew, nNew)) / (Math.pow(1 + rNew, nNew) - 1);
        const newTotalInterest = (newMonthlyPI * nNew) - currentBalance;

        const monthlySavings = currentMonthlyPI - newMonthlyPI;
        const breakEvenMonths = monthlySavings > 0 ? refinanceCosts / monthlySavings : Infinity;

        return {
            currentMonthlyPI,
            newMonthlyPI,
            monthlySavings,
            currentTotalInterest,
            newTotalInterest,
            totalInterestSavings: currentTotalInterest - newTotalInterest,
            breakEvenMonths
        };
    };

    CalculatorLogic.calculateRentAffordability = function(annualIncome, percentage = 30) {
        const monthlyGrossIncome = annualIncome / 12;
        const affordableRent = monthlyGrossIncome * (percentage / 100);
        
        return {
            monthlyGrossIncome,
            affordableRent,
            annualRent: affordableRent * 12
        };
    };

    CalculatorLogic.calculateAPR = function(loanAmount, interestRate, loanTermYears, upfrontFees) {
        const netLoanAmount = loanAmount - upfrontFees;
        const monthlyRate = (interestRate / 100) / 12;
        const totalMonths = loanTermYears * 12;
        
        const monthlyPayment = (monthlyRate === 0) 
            ? loanAmount / totalMonths 
            : loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);

        let low = 0;
        let high = 1.0; 
        let apr = 0;
        
        for (let i = 0; i < 100; i++) {
            const mid = (low + high) / 2;
            const r = mid / 12;
            const pv = (r === 0) 
                ? monthlyPayment * totalMonths 
                : monthlyPayment * (1 - Math.pow(1 + r, -totalMonths)) / r;
            
            if (pv > netLoanAmount) {
                low = mid;
            } else {
                high = mid;
            }
            apr = mid;
        }
        
        return {
            monthlyPayment,
            apr: apr * 100
        };
    };

    /**
     * Cash Back or Low Interest Calculator
     */
    CalculatorLogic.calculateCashBackVsLowInterest = function(price, term, down, tradeIn, taxRate, fees, cashBack, highRate, lowRate) {
        const calculateLoanInternal = (p, r_percent, t) => {
            const r = (r_percent / 100) / 12;
            const m = (r === 0) ? p / t : p * (r * Math.pow(1 + r, t)) / (Math.pow(1 + r, t) - 1);
            return {
                monthly: m,
                totalPayments: m * t,
                interest: (m * t) - p
            };
        };

        const tax = Math.max(0, (price - tradeIn)) * (taxRate / 100);
        
        // Scenario A: Cash Back
        const principalA = price - down - tradeIn - cashBack + tax + fees;
        const loanA = calculateLoanInternal(principalA, highRate, term);
        const totalCostA = loanA.totalPayments + down + tradeIn;

        // Scenario B: Low Interest
        const principalB = price - down - tradeIn + tax + fees;
        const loanB = calculateLoanInternal(principalB, lowRate, term);
        const totalCostB = loanB.totalPayments + down + tradeIn;

        return {
            cashBack: {
                principal: principalA,
                monthly: loanA.monthly,
                interest: loanA.interest,
                totalCost: totalCostA
            },
            lowInterest: {
                principal: principalB,
                monthly: loanB.monthly,
                interest: loanB.interest,
                totalCost: totalCostB
            },
            better: totalCostA < totalCostB ? 'Cash Back' : 'Low Interest',
            savings: Math.abs(totalCostA - totalCostB)
        };
    };

    /**
     * College Cost Calculator Logic
     */
    CalculatorLogic.calculateCollegeCost = function(currentCost, inflation, duration, savingsNow, returnRate, taxRate, yearsToStart) {
        const r_inc = inflation / 100;
        const r_ret = (returnRate / 100) * (1 - (taxRate / 100));

        // Future annual cost when college starts
        const annualAtStart = currentCost * Math.pow(1 + r_inc, yearsToStart);
        
        // Total cost for all years
        let totalCost = 0;
        for (let i = 0; i < duration; i++) {
            totalCost += annualAtStart * Math.pow(1 + r_inc, i);
        }

        // Future value of current savings
        const savingsAtStart = savingsNow * Math.pow(1 + r_ret, yearsToStart);

        return {
            annualAtStart,
            totalCost,
            savingsAtStart,
            gap: Math.max(0, totalCost - savingsAtStart)
        };
    };

    /**
     * Multiple Debt Payoff Calculator (Debt Avalanche/Snowball)
     * @param {Array} debts - [{name, balance, minPayment, rate}]
     * @param {number} monthlyBudget
     * @param {string} method - 'avalanche' or 'snowball'
     */
    CalculatorLogic.calculateDebtPayoff = function(debts, monthlyBudget, method = 'avalanche') {
        let currentDebts = debts.map(d => ({...d, balance: parseFloat(d.balance)}));
        let totalInterest = 0;
        let months = 0;
        const schedule = [];

        while (currentDebts.some(d => d.balance > 0) && months < 600) { // Max 50 years
            months++;
            let monthlyInterest = 0;
            let totalMinPayments = 0;
            
            // 1. Apply interest and identify active debts
            currentDebts.forEach(d => {
                if (d.balance > 0) {
                    const interest = d.balance * (d.rate / 100 / 12);
                    d.balance += interest;
                    monthlyInterest += interest;
                    totalInterest += interest;
                    totalMinPayments += d.minPayment;
                }
            });

            if (totalMinPayments > monthlyBudget) {
                return { error: "Monthly budget is less than total minimum payments." };
            }

            let extraPayment = monthlyBudget - totalMinPayments;

            // 2. Sort for strategy
            if (method === 'avalanche') {
                currentDebts.sort((a, b) => b.rate - a.rate);
            } else {
                currentDebts.sort((a, b) => a.balance - b.balance);
            }

            // 3. Make payments
            // First, make all minimum payments
            currentDebts.forEach(d => {
                if (d.balance > 0) {
                    let payment = Math.min(d.balance, d.minPayment);
                    d.balance -= payment;
                }
            });

            // Then, apply extra payment to the priority debt
            for (let d of currentDebts) {
                if (d.balance > 0) {
                    let payment = Math.min(d.balance, extraPayment);
                    d.balance -= payment;
                    extraPayment -= payment;
                    if (extraPayment <= 0) break;
                }
            }

            if (months % 12 === 0 || !currentDebts.some(d => d.balance > 0)) {
                schedule.push({
                    month: months,
                    totalRemaining: currentDebts.reduce((sum, d) => sum + d.balance, 0),
                    totalInterest: totalInterest
                });
            }
        }

        return {
            totalMonths: months,
            totalInterest: totalInterest,
            totalPaid: debts.reduce((sum, d) => sum + parseFloat(d.balance), 0) + totalInterest,
            schedule: schedule
        };
    };

    CalculatorLogic.calculate401k = function(currentAge, retireAge, currentBalance, annualSalary, salaryIncrease, contributionRate, employerMatch, employerMatchLimit, expectedReturn) {
        let balance = currentBalance;
        let salary = annualSalary;
        const years = retireAge - currentAge;
        const monthlyReturn = (expectedReturn / 100) / 12;
        const yearlyData = [];

        let totalContributions = 0;
        let totalEmployerMatch = 0;

        for (let year = 1; year <= years; year++) {
            let yearlyContrib = 0;
            let yearlyMatch = 0;
            
            for (let month = 1; month <= 12; month++) {
                const monthlySalary = salary / 12;
                const monthlyContrib = monthlySalary * (contributionRate / 100);
                const monthlyMatch = Math.min(monthlySalary * (contributionRate / 100), monthlySalary * (employerMatchLimit / 100)) * (employerMatch / 100);
                
                balance = (balance * (1 + monthlyReturn)) + monthlyContrib + monthlyMatch;
                
                yearlyContrib += monthlyContrib;
                yearlyMatch += monthlyMatch;
                totalContributions += monthlyContrib;
                totalEmployerMatch += monthlyMatch;
            }

            yearlyData.push({
                year: year,
                age: currentAge + year,
                balance: balance,
                contribution: yearlyContrib,
                match: yearlyMatch
            });

            salary *= (1 + (salaryIncrease / 100));
        }

        return {
            finalBalance: balance,
            totalContributions,
            totalEmployerMatch,
            totalInterest: balance - currentBalance - totalContributions - totalEmployerMatch,
            yearlyData
        };
    };

    CalculatorLogic.calculateAnnuity = function(principal, pmt, years, rate, compounding = 12, timing = 'end') {
        const r = (rate / 100) / compounding;
        const n = years * compounding;
        let fv;

        if (r === 0) {
            fv = principal + pmt * n;
        } else {
            const compoundFactor = Math.pow(1 + r, n);
            const pmtFactor = (timing === 'end') ? (compoundFactor - 1) / r : ((compoundFactor - 1) / r) * (1 + r);
            fv = principal * compoundFactor + pmt * pmtFactor;
        }

        return {
            futureValue: fv,
            totalPrincipal: principal + pmt * n,
            totalInterest: fv - (principal + pmt * n)
        };
    };

    CalculatorLogic.calculateArmyBodyFat = function(gender, age, weight, waistInches) {
        let bf = 0;
        if (gender === 'm') {
            bf = 2.0 * waistInches - (4 / 35) * weight - 28.143;
        } else {
            bf = (7 / 6) * waistInches - (1 / 60) * weight - 5.667;
        }
        
        bf = Math.round(bf);
        if (bf < 0) bf = 0;

        let standard = 0;
        if (gender === 'm') {
            if (age <= 20) standard = 20;
            else if (age <= 27) standard = 22;
            else if (age <= 39) standard = 24;
            else standard = 26;
        } else {
            if (age <= 20) standard = 30;
            else if (age <= 27) standard = 32;
            else if (age <= 39) standard = 34;
            else standard = 36;
        }

        return {
            bodyFat: bf,
            standard: standard,
            compliant: bf <= standard,
            diff: bf - standard
        };
    };

    CalculatorLogic.calculateAverageReturn = function(data, type = 'cashflow') {
        if (type === 'returns') {
            // data: [{return: 10, years: 1, months: 2}, ...]
            let cumulativeFactor = 1;
            let totalYears = 0;
            for (const item of data) {
                const r = parseFloat(item.return) / 100;
                const t = (parseFloat(item.years) || 0) + (parseFloat(item.months) || 0) / 12;
                if (t > 0) {
                    cumulativeFactor *= (1 + r);
                    totalYears += t;
                }
            }
            const cumulativeReturn = (cumulativeFactor - 1) * 100;
            const averageReturn = (totalYears > 0) ? (Math.pow(cumulativeFactor, 1 / totalYears) - 1) * 100 : 0;
            return {
                cumulativeReturn,
                averageReturn,
                totalYears
            };
        } else {
            // cashflow: {beginBalance, beginDate, endBalance, endDate, flows: [{amount, date, type: 'd'|'w'}]}
            const flows = [];
            const startDate = new Date(data.beginDate);
            const endDate = new Date(data.endDate);
            
            flows.push({ amount: -parseFloat(data.beginBalance), days: 0 });
            
            for (const flow of data.flows) {
                if (!flow.amount || !flow.date) continue;
                const date = new Date(flow.date);
                const days = (date - startDate) / (1000 * 60 * 60 * 24);
                const amount = parseFloat(flow.amount) * (flow.type === 'd' ? -1 : 1);
                flows.push({ amount, days });
            }
            
            const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
            flows.push({ amount: parseFloat(data.endBalance), days: totalDays });

            // IRR Solver (Newton-Raphson)
            // NPV = sum( F_i / (1+r)^(t_i/365) )
            const npv = (r) => {
                return flows.reduce((acc, f) => acc + f.amount / Math.pow(1 + r, f.days / 365), 0);
            };
            const dnpv = (r) => {
                return flows.reduce((acc, f) => acc - (f.days / 365) * f.amount / Math.pow(1 + r, f.days / 365 + 1), 0);
            };

            let r = 0.1; // initial guess
            for (let i = 0; i < 20; i++) {
                const val = npv(r);
                if (Math.abs(val) < 0.01) break;
                const der = dnpv(r);
                if (der === 0) break;
                r = r - val / der;
            }

            return {
                averageReturn: r * 100,
                totalYears: totalDays / 365
            };
        }
    };

    CalculatorLogic.calculateBandwidth = function(params) {
        const units = {
            'b': 1, 'kb': 1000, 'mb': 1000000, 'gb': 1000000000, 'tb': 1000000000000,
            'B': 8, 'KB': 8000, 'MB': 8000000, 'GB': 8000000000, 'TB': 8000000000000
        };

        if (params.type === 'convert') {
            const bits = params.amount * units[params.unit];
            const results = {};
            for (const u in units) {
                results[u] = bits / units[u];
            }
            return results;
        } else if (params.type === 'download') {
            const bits = params.size * units[params.sizeUnit];
            const speed = params.bandwidth * units[params.bandwidthUnit];
            const seconds = bits / speed;
            return { seconds };
        } else if (params.type === 'website') {
            const periodUnits = { 'second': 1, 'minute': 60, 'hour': 3600, 'day': 86400, 'week': 604800, 'month': 2592000, 'year': 31536000 };
            const totalBits = params.pageViews * params.pageSize * units[params.pageSizeUnit] * params.redundancy;
            const bitsPerSecond = totalBits / periodUnits[params.period];
            return { bitsPerSecond };
        } else if (params.type === 'hosting') {
            const bitsPerMonth = params.usage * units[params.usageUnit];
            const bitsPerSecond = bitsPerMonth / 2592000; // 30 days
            return { bitsPerSecond };
        }
    };

    CalculatorLogic.calculateAnnuityPayout = function(principal, rate, yearsOrPayout, frequency = 12, type = 'fixlength') {
        // calculator.net uses annual rate as APY for annuity payout
        const r = Math.pow(1 + rate / 100, 1 / frequency) - 1;
        let payout, years, totalPayments;

        if (type === 'fixlength') {
            years = yearsOrPayout;
            const n = years * frequency;
            if (r === 0) {
                payout = principal / n;
            } else {
                payout = principal * r / (1 - Math.pow(1 + r, -n));
            }
            totalPayments = n;
        } else {
            payout = yearsOrPayout;
            if (r === 0) {
                totalPayments = principal / payout;
            } else {
                // n = -ln(1 - r*PV/P) / ln(1+r)
                const val = 1 - (r * principal) / payout;
                if (val <= 0) {
                    totalPayments = Infinity; // Payout too small to cover interest
                } else {
                    totalPayments = -Math.log(val) / Math.log(1 + r);
                }
            }
            years = totalPayments / frequency;
        }

        const schedule = [];
        let balance = principal;
        let totalInterest = 0;
        let totalPaid = 0;

        // Use a safe limit for iterations
        const maxPeriods = (totalPayments === Infinity) ? 1200 : Math.ceil(totalPayments);
        
        for (let i = 1; i <= maxPeriods; i++) {
            let interest = balance * r;
            let currentPayout = payout;
            
            if (i === maxPeriods && totalPayments !== Infinity) {
                // Adjust last payment
                currentPayout = balance + interest;
            }

            if (currentPayout > balance + interest) {
                currentPayout = balance + interest;
            }

            totalInterest += interest;
            totalPaid += currentPayout;
            balance = balance + interest - currentPayout;

            if (i % frequency === 0 || i === maxPeriods) {
                schedule.push({
                    period: i,
                    year: Math.ceil(i / frequency),
                    balance: Math.max(0, balance),
                    interest: totalInterest,
                    totalPaid: totalPaid
                });
            }
            
            if (balance <= 0) break;
        }

        return {
            payout: payout,
            years: years,
            totalPaid: totalPaid,
            totalInterest: totalInterest,
            schedule: schedule
        };
    };

    CalculatorLogic.calculateAutoLease = function(price, down, tradeIn, tax, term, moneyFactor, residual) {
        const capCost = price - down - tradeIn;
        const monthlyDepreciation = (capCost - residual) / term;
        const monthlyFinance = (capCost + residual) * moneyFactor;
        const basePayment = monthlyDepreciation + monthlyFinance;
        const totalMonthly = basePayment * (1 + tax / 100);

        return {
            basePayment,
            totalMonthly,
            totalLeaseCost: (totalMonthly * term) + down + tradeIn,
            monthlyDepreciation,
            monthlyFinance
        };
    };

    CalculatorLogic.calculateRentalProperty = function(params) {
        const price = parseFloat(params.price) || 0;
        const down = parseFloat(params.down) || 0;
        const rate = parseFloat(params.rate) || 0;
        const term = parseFloat(params.term) || 0;
        const closing = parseFloat(params.closing) || 0;
        const repairs = parseFloat(params.repairs) || 0;
        
        const monthlyRent = parseFloat(params.monthlyRent) || 0;
        const vacancy = parseFloat(params.vacancy) || 0; // %
        const management = parseFloat(params.management) || 0; // %
        
        const annualTax = parseFloat(params.annualTax) || 0;
        const annualInsurance = parseFloat(params.annualInsurance) || 0;
        const annualHOA = parseFloat(params.annualHOA) || 0;
        const annualMaintenance = parseFloat(params.annualMaintenance) || 0;
        const annualOther = parseFloat(params.annualOther) || 0;

        const totalInitialInvestment = down + closing + repairs;
        const loanAmount = price - down;
        
        // Mortgage payment
        let monthlyMortgage = 0;
        if (loanAmount > 0) {
            const r = (rate / 100) / 12;
            const n = term * 12;
            monthlyMortgage = (r === 0) ? loanAmount / n : loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        }

        // Monthly Income
        const grossMonthlyIncome = monthlyRent;
        const vacancyLoss = grossMonthlyIncome * (vacancy / 100);
        const managementFee = grossMonthlyIncome * (management / 100);
        const netMonthlyIncome = grossMonthlyIncome - vacancyLoss - managementFee;

        // Monthly Expenses
        const monthlyTax = annualTax / 12;
        const monthlyInsurance = annualInsurance / 12;
        const monthlyHOA = annualHOA / 12;
        const monthlyMaintenance = annualMaintenance / 12;
        const monthlyOther = annualOther / 12;
        
        const totalOperatingExpenses = monthlyTax + monthlyInsurance + monthlyHOA + monthlyMaintenance + monthlyOther;
        
        const monthlyCashFlow = netMonthlyIncome - totalOperatingExpenses - monthlyMortgage;
        const annualCashFlow = monthlyCashFlow * 12;
        
        const annualNOI = (netMonthlyIncome - totalOperatingExpenses) * 12;
        const capRate = (annualNOI / price) * 100;
        const cashOnCash = (annualCashFlow / totalInitialInvestment) * 100;

        return {
            totalInitialInvestment,
            monthlyMortgage,
            netMonthlyIncome,
            totalOperatingExpenses,
            monthlyCashFlow,
            annualCashFlow,
            annualNOI,
            capRate,
            cashOnCash
        };
    };

    CalculatorLogic.calculateMacro = function(age, gender, feet, inches, lbs, activity, goal) {
        const wKg = lbs * 0.453592;
        const hCm = ((feet * 12) + inches) * 2.54;
        
        // Mifflin-St Jeor
        let bmr = (10 * wKg) + (6.25 * hCm) - (5 * age) + (gender === 'm' ? 5 : -161);
        
        const activityFactors = {
            'sedentary': 1.2,
            'light': 1.375,
            'moderate': 1.55,
            'active': 1.725,
            'veryActive': 1.9
        };
        
        const maintenance = bmr * (activityFactors[activity] || 1.2);
        
        const goalOffsets = {
            'maintain': 0,
            'mildLoss': -250,
            'loss': -500,
            'extremeLoss': -1000,
            'mildGain': 250,
            'gain': 500,
            'extremeGain': 1000
        };
        
        const targetCalories = maintenance + (goalOffsets[goal] || 0);
        
        // Standard Balance: 30% Protein, 30% Fat, 40% Carbs
        // Protein: 4 kcal/g, Fat: 9 kcal/g, Carbs: 4 kcal/g
        return {
            calories: targetCalories,
            protein: (targetCalories * 0.30) / 4,
            fat: (targetCalories * 0.30) / 9,
            carbs: (targetCalories * 0.40) / 4,
            bmr: bmr,
            maintenance: maintenance
        };
    };

    CalculatorLogic.calculateBigNumber = function(x, y, op, precision = 20) {
        let m;
        if (typeof require !== 'undefined') {
            try { m = require('mathjs'); } catch(e) {}
        }
        if (!m && typeof root !== 'undefined' && root.math) m = root.math;
        if (!m && typeof window !== 'undefined' && window.math) m = window.math;
        
        if (!m) return "Error: mathjs library not found";

        const math = m.create(m.all);
        math.config({
            number: 'BigNumber',
            precision: 256 // high internal precision
        });

        try {
            const bx = math.bignumber(x);
            let by;
            if (y !== null && y !== undefined && y !== '' && op !== 'sqrt' && op !== 'square' && op !== 'factor') {
                by = math.bignumber(y);
            }

            let result;
            switch(op) {
                case 'plus': result = math.add(bx, by); break;
                case 'minus': result = math.subtract(bx, by); break;
                case 'multiple': result = math.multiply(bx, by); break;
                case 'divide': result = math.divide(bx, by); break;
                case 'pow': result = math.pow(bx, by); break;
                case 'sqrt': result = math.sqrt(bx); break;
                case 'square': result = math.multiply(bx, bx); break;
                case 'factor': result = math.factorial(bx); break;
                case 'mod': result = math.mod(bx, by); break;
                case 'gcd': result = math.gcd(bx, by); break;
                case 'lcm': result = math.lcm(bx, by); break;
                default: throw new Error("Invalid operator");
            }
            
            return math.format(result, { notation: 'fixed', precision: parseInt(precision) });
        } catch (e) {
            return "Error: " + e.message;
        }
    };

    CalculatorLogic.calculateBinary = function(v1, v2, op) {
        if (!/^[01]+$/.test(v1) || !/^[01]+$/.test(v2)) return null;
        
        const n1 = parseInt(v1, 2);
        const n2 = parseInt(v2, 2);

        let res;
        switch(op) {
            case '+': res = n1 + n2; break;
            case '-': res = n1 - n2; break;
            case '*': res = n1 * n2; break;
            case '/': res = n2 === 0 ? null : Math.floor(n1 / n2); break;
            default: return null;
        }

        if (res === null) return null;
        return {
            binary: (res >>> 0).toString(2),
            decimal: res.toString(10),
            hex: res.toString(16).toUpperCase()
        };
    };

    CalculatorLogic.calculateBTU = function(params) {
        if (params.ctype === 'room') {
            const size = parseFloat(params.roomsize) || 0;
            const height = parseFloat(params.ceilingheight) || 8;
            const people = parseInt(params.people) || 0;
            const type = params.roomtype || 'living';
            const insulation = params.insulation || 'average';
            const exposure = params.sunexposure || 'average';
            const climate = params.climate || 'average';

            let btu = size * 20;

            if (height > 8) {
                btu *= (1 + (height - 8) * 0.1);
            }

            if (people > 2) {
                btu += (people - 2) * 600;
            }

            if (type === 'kitchen') {
                btu += 4000;
            }

            if (insulation === 'good') btu *= 0.9;
            if (insulation === 'poor') btu *= 1.2;

            if (exposure === 'shaded') btu *= 0.9;
            if (exposure === 'sunny') btu *= 1.1;

            if (climate === 'cold') btu *= 0.9;
            if (climate === 'hot') btu *= 1.1;

            return { btu: Math.round(btu) };
        } else {
            const width = parseFloat(params.width) || 0;
            const length = parseFloat(params.length) || 0;
            const height = parseFloat(params.height) || 0;
            const insulation = params.insulation || 'average';
            const tempDiff = parseFloat(params.temperature) || 0;

            const volume = width * length * height;
            
            let factor = 0.133; // Average insulation factor
            if (insulation === 'good') factor = 0.1;
            if (insulation === 'poor') factor = 0.18;

            let btu = volume * tempDiff * factor;

            return { btu: Math.round(btu) };
        }
    };

    CalculatorLogic.calculateBusinessLoan = function(amount, rate, years, months, paybackFreq, compoundFreq, originationFeePct, docFee, otherFees) {
        const totalMonths = years * 12 + months;
        const principal = amount;
        
        // origination fee is often a percentage of loan amount
        const fees = (principal * (originationFeePct / 100)) + docFee + otherFees;
        
        // Standard loan payment formula
        // P = L[i(1+i)^n]/[(1+i)^n-1]
        // But we need to handle different compounding and payback frequencies
        
        const annualRate = rate / 100;
        // Periodic rate based on compounding
        // i_eff = (1 + r/n)^n - 1
        const effAnnualRate = Math.pow(1 + annualRate / compoundFreq, compoundFreq) - 1;
        // Periodic rate for payback
        const periodicRate = Math.pow(1 + effAnnualRate, 1 / paybackFreq) - 1;
        const totalPeriods = (totalMonths / 12) * paybackFreq;

        let payment;
        if (periodicRate === 0) {
            payment = principal / totalPeriods;
        } else {
            payment = principal * (periodicRate * Math.pow(1 + periodicRate, totalPeriods)) / (Math.pow(1 + periodicRate, totalPeriods) - 1);
        }

        const totalPaid = payment * totalPeriods;
        const totalInterest = totalPaid - principal;
        const totalCost = totalPaid + (docFee + otherFees); // Origination is usually in the loan or upfront

        // APR calculation: find rate 'r' such that PV of payments = (Principal - Upfront Fees)
        // If fees are upfront, net loan = principal - fees
        const netLoan = principal - fees;
        
        let low = 0;
        let high = 1.0;
        let apr = 0;
        for (let i = 0; i < 100; i++) {
            const mid = (low + high) / 2;
            const r = mid / paybackFreq;
            const pv = (r === 0) ? payment * totalPeriods : payment * (1 - Math.pow(1 + r, -totalPeriods)) / r;
            if (pv > netLoan) low = mid;
            else high = mid;
            apr = mid;
        }

        return {
            periodicPayment: payment,
            totalInterest,
            totalFees: fees,
            totalCost: totalInterest + principal + fees,
            apr: apr * 100
        };
    };

    CalculatorLogic.calculateCaloriesBurned = function(weightKg, durationMinutes, met) {
        // Calories = (Time × MET × Body Weight) / 200 (if weight in kg)
        // Note: Some formulas use 200, others 60 if MET is per hour.
        // The standard formula is: Calories = MET * weight_kg * (duration_hours)
        // Or: Calories = (MET * 3.5 * weight_kg / 200) * duration_minutes
        
        // Let's use the one from calculator.net: (Time_min * MET * weight_kg) / 200? 
        // Wait, (Time_min * MET * weight_kg) / 200 is actually (MET * 3.5 * weight_kg / 200) * time
        // Actually, 1 MET = 1 kcal/kg/hour.
        // So Calories = MET * weight_kg * (duration_minutes / 60)
        
        const calories = met * weightKg * (durationMinutes / 60);
        return {
            calories: calories
        };
    };

    CalculatorLogic.calculateConfidenceInterval = function(sampleMean, sampleSize, stdDev, confidenceLevel) {
        // Z-table for common confidence levels
        const zTable = {
            70: 1.036,
            75: 1.150,
            80: 1.282,
            85: 1.440,
            90: 1.645,
            95: 1.960,
            96: 2.054,
            97: 2.170,
            98: 2.326,
            99: 2.576,
            99.5: 2.807,
            99.9: 3.291
        };

        const z = zTable[confidenceLevel] || 1.960; // Default to 95% if not found
        const marginOfError = z * (stdDev / Math.sqrt(sampleSize));

        return {
            marginOfError: marginOfError,
            lowerLimit: sampleMean - marginOfError,
            upperLimit: sampleMean + marginOfError,
            zValue: z
        };
    };

    CalculatorLogic.calculateCreditCard = function(balance, rate, goal, value) {
        const r = (rate / 100) / 12;
        
        if (goal === 'time') {
            // value is number of months
            const n = value;
            if (r === 0) {
                const pmt = balance / n;
                return { payment: pmt, totalInterest: 0, totalPaid: balance };
            }
            const pmt = balance * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const totalPaid = pmt * n;
            return { payment: pmt, totalInterest: totalPaid - balance, totalPaid: totalPaid };
        } else {
            // goal is 'payment', value is monthly payment
            const pmt = value;
            if (pmt <= balance * r) {
                return { error: "Payment too low to cover interest. You will never pay off the balance." };
            }
            if (r === 0) {
                const n = balance / pmt;
                return { months: n, totalInterest: 0, totalPaid: balance };
            }
            const n = -Math.log(1 - (balance * r) / pmt) / Math.log(1 + r);
            const totalPaid = pmt * n;
            return { months: n, totalInterest: totalPaid - balance, totalPaid: totalPaid };
        }
    };

    CalculatorLogic.calculateCommission = function(salesPrice, ratePct, baseAmount = 0) {
        const commission = salesPrice * (ratePct / 100);
        return {
            commission: commission,
            total: commission + baseAmount
        };
    };

    CalculatorLogic.calculateTieredCommission = function(salesPrice, tiers, baseAmount = 0) {
        // tiers: [{limit: 10000, rate: 5}, {limit: 20000, rate: 10}, {limit: Infinity, rate: 15}]
        let totalCommission = 0;
        let remainingSales = salesPrice;
        let prevLimit = 0;

        for (const tier of tiers) {
            if (remainingSales <= 0) break;
            const tierRange = tier.limit - prevLimit;
            const salesInTier = Math.min(remainingSales, tierRange);
            totalCommission += salesInTier * (tier.rate / 100);
            remainingSales -= salesInTier;
            prevLimit = tier.limit;
        }

        return {
            commission: totalCommission,
            total: totalCommission + baseAmount
        };
    };

    /**
     * Currency Calculator Logic
     * @param {number} amount - Amount to convert
     * @param {number} fromRate - Exchange rate of source currency (relative to base)
     * @param {number} toRate - Exchange rate of target currency (relative to base)
     */
    CalculatorLogic.calculateCurrency = function(amount, fromRate, toRate) {
        if (!fromRate || !toRate || isNaN(amount)) return 0;
        return (amount / fromRate) * toRate;
    };

    /**
     * Debt Consolidation Calculator Logic
     * @param {Array} debts - Array of {balance, rate, monthly}
     * @param {number} loanRate - Interest rate of new loan (%)
     * @param {number} loanTerm - Term of new loan (years)
     */
    CalculatorLogic.calculateDebtConsolidation = function(debts, loanRate, loanTerm) {
        let totalBalance = 0;
        let currentTotalMonthly = 0;
        
        debts.forEach(d => {
            totalBalance += d.balance;
            currentTotalMonthly += d.monthly;
        });

        const newLoan = CalculatorLogic.calculateLoan(totalBalance, loanRate, loanTerm);

        return {
            totalBalance: totalBalance,
            currentMonthly: currentTotalMonthly,
            newMonthly: newLoan.monthly,
            monthlySavings: currentTotalMonthly - newLoan.monthly,
            newTotalInterest: newLoan.totalInterest,
            newTotalPayment: newLoan.totalPayment
        };
    };

    /**
     * Debt Payoff Calculator Logic
     * @param {number} balance - Current debt balance
     * @param {number} rate - Annual interest rate (%)
     * @param {number} monthly - Monthly payment amount
     */
    CalculatorLogic.calculateDebtPayoff = function(balance, rate, monthly) {
        if (balance <= 0) return { months: 0, totalInterest: 0, totalPayment: 0 };
        const monthlyRate = (rate / 100) / 12;
        
        if (monthlyRate === 0) {
            return {
                months: Math.ceil(balance / monthly),
                totalInterest: 0,
                totalPayment: balance
            };
        }

        if (monthly <= balance * monthlyRate) {
            return { error: "Monthly payment too low to cover interest." };
        }

        const months = -Math.log(1 - (balance * monthlyRate) / monthly) / Math.log(1 + monthlyRate);

        return {
            months: Math.ceil(months),
            totalInterest: (Math.ceil(months) * monthly) - balance,
            totalPayment: Math.ceil(months) * monthly
        };
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = CalculatorLogic;
    else root.CalculatorLogic = CalculatorLogic;
})(typeof self !== 'undefined' ? self : this);
