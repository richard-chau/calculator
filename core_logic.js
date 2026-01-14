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

    CalculatorLogic.calculateAutoLoan = function(price, termMonths, rate, tax) {
        const taxedPrice = price * (1 + tax / 100);
        const r = (rate / 100) / 12;
        const n = termMonths;
        let m = (r === 0) ? taxedPrice / n : taxedPrice * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        return { monthly: m, totalCost: m * n };
    };

    CalculatorLogic.calculateInterest = function(p, r, t, frequency = 1) {
        // frequency: 1 for annually, 12 for monthly, 4 for quarterly, etc.
        const amount = p * Math.pow(1 + (r / 100) / frequency, t * frequency);
        return { total: amount, interest: amount - p };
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

    // --- Health ---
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

    CalculatorLogic.calculateCalories = function(age, gender, feet, inches, lbs) {
        const wKg = lbs * 0.453592;
        const hCm = ((feet * 12) + inches) * 2.54;
        let bmr = (10 * wKg) + (6.25 * hCm) - (5 * age) + (gender === 'm' ? 5 : -161);
        return { bmr, maintenance: bmr * 1.2 };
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

    if (typeof module !== 'undefined' && module.exports) module.exports = CalculatorLogic;
    else root.CalculatorLogic = CalculatorLogic;
})(typeof self !== 'undefined' ? self : this);
