// Controller Logic - Connects UI to Core Logic
// Needs 'CalculatorLogic' to be loaded first

(function(root) {
    
    // Check if we are in a browser or node
    const Logic = root.CalculatorLogic || (typeof require !== 'undefined' ? require('./core_logic') : null);

    const Controllers = {
        
        calculateMortgage: function() {
            if (!Logic) return;
            const P = parseFloat(document.getElementById('mPrice').value);
            const D = parseFloat(document.getElementById('mDown').value);
            const R = parseFloat(document.getElementById('mRate').value);
            const T = parseFloat(document.getElementById('mTerm').value);
            
            const result = Logic.calculateMortgage(P, D, R, T);

            document.getElementById('resMonthly').innerText = '$' + result.monthly.toFixed(2);
            document.getElementById('resInterest').innerText = '$' + result.totalInterest.toFixed(2);
            document.getElementById('resTotal').innerText = '$' + result.totalPayment.toFixed(2);
            document.getElementById('mResult').style.display = 'block';
        },

        calculateLoan: function() {
            if (!Logic) return;
            const P = parseFloat(document.getElementById('lAmount').value);
            const R = parseFloat(document.getElementById('lRate').value);
            const T = parseFloat(document.getElementById('lTerm').value);
            
            const result = Logic.calculateLoan(P, R, T);

            document.getElementById('resLMonthly').innerText = '$' + result.monthly.toFixed(2);
            document.getElementById('resLInterest').innerText = '$' + result.totalInterest.toFixed(2);
            document.getElementById('resLTotal').innerText = '$' + result.totalPayment.toFixed(2);
            document.getElementById('lResult').style.display = 'block';

            // Render Amortization Schedule
            if (result.schedule) {
                const tbody = document.getElementById('scheduleBody');
                if (tbody) {
                    tbody.innerHTML = result.schedule.filter((_, i) => i % 12 === 0 || i === result.schedule.length - 1).map(row => `
                        <tr>
                            <td align="center">${row.month}</td>
                            <td>$${row.interest.toFixed(2)}</td>
                            <td>$${row.principal.toFixed(2)}</td>
                            <td>$${row.balance.toFixed(2)}</td>
                        </tr>
                    `).join('') + `<tr><td colspan="4" style="text-align:center; font-size:12px; color:#999;">Showing annual milestones. See full monthly breakdown in professional reports.</td></tr>`;
                    document.getElementById('scheduleArea').style.display = 'block';
                }
            }
        },

        calculateBMI: function() {
            if (!Logic) return;
            const feet = parseFloat(document.getElementById('bmiFeet').value);
            const inches = parseFloat(document.getElementById('bmiInches').value);
            const lbs = parseFloat(document.getElementById('bmiWeight').value);

            const result = Logic.calculateBMI(feet, inches, lbs);

            let color = "black";
            if (result.status === "Normal weight") color = "green";
            else if (result.status === "Obese") color = "red";
            else color = "orange";

            document.getElementById('resBMI').innerText = result.bmi.toFixed(1);
            document.getElementById('resStatus').innerText = result.status;
            document.getElementById('resStatus').style.color = color;
            document.getElementById('bmiResult').style.display = 'block';
        },

        calculateCalories: function() {
            if (!Logic) return;
            const age = parseFloat(document.getElementById('cAge').value);
            const feet = parseFloat(document.getElementById('cFeet').value);
            const inches = parseFloat(document.getElementById('cInches').value);
            const lbs = parseFloat(document.getElementById('cWeight').value);
            const genderEl = document.querySelector('input[name="cGender"]:checked');
            const gender = genderEl ? genderEl.value : 'm';

            const result = Logic.calculateCalories(age, gender, feet, inches, lbs);

            document.getElementById('resBMR').innerText = Math.round(result.bmr);
            document.getElementById('resCalories').innerText = Math.round(result.maintenance); 
            document.getElementById('cResult').style.display = 'block';
        },

        calcP1: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('p1Percent').value);
            const v = parseFloat(document.getElementById('p1Value').value);
            const res = Logic.percentOf(p, v);
            document.getElementById('valP1').innerText = res.toFixed(2);
            document.getElementById('resP1').style.display = 'block';
        },

        calcP2: function() {
            if (!Logic) return;
            const v1 = parseFloat(document.getElementById('p2Val1').value);
            const v2 = parseFloat(document.getElementById('p2Val2').value);
            const res = Logic.percentWhat(v1, v2);
            document.getElementById('valP2').innerText = res.toFixed(2);
            document.getElementById('resP2').style.display = 'block';
        },

        calculateAge: function() {
            if (!Logic) return;
            const dobStr = document.getElementById('dob').value;
            const ageAtStr = document.getElementById('ageAt').value;
            const result = Logic.calculateAge(dobStr, ageAtStr);
            document.getElementById('ageString').innerText = result;
            document.getElementById('ageResult').style.display = 'block';
        },

        calculateAutoLoan: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('aPrice').value);
            const t = parseFloat(document.getElementById('aTerm').value);
            const r = parseFloat(document.getElementById('aRate').value);
            const tx = parseFloat(document.getElementById('aTax').value);
            const result = Logic.calculateAutoLoan(p, t, r, tx);
            document.getElementById('resAMonthly').innerText = '$' + result.monthly.toFixed(2);
            document.getElementById('resATotal').innerText = '$' + result.totalCost.toFixed(2);
            document.getElementById('aResult').style.display = 'block';
        },

        calculateBodyFat: function() {
            if (!Logic) return;
            const w = parseFloat(document.getElementById('bfWaist').value);
            const n = parseFloat(document.getElementById('bfNeck').value);
            const ft = parseFloat(document.getElementById('bfFeet').value);
            const inc = parseFloat(document.getElementById('bfInches').value);
            const bf = Logic.calculateBodyFat(w, n, ft, inc);
            document.getElementById('resBF').innerText = bf.toFixed(1) + '%';
            document.getElementById('bfResult').style.display = 'block';
        },

        calculateFraction: function() {
            if (!Logic) return;
            const n1 = parseInt(document.getElementById('fN1').value);
            const d1 = parseInt(document.getElementById('fD1').value);
            const n2 = parseInt(document.getElementById('fN2').value);
            const d2 = parseInt(document.getElementById('fD2').value);
            const op = document.getElementById('fOp').value;
            const res = Logic.calculateFraction(n1, d1, n2, d2, op);
            document.getElementById('resFrac').innerText = `${res.n}/${res.d} (${res.decimal.toFixed(4)})`;
            document.getElementById('fracResult').style.display = 'block';
        },

        generateRandom: function() {
            if (!Logic) return;
            const min = parseInt(document.getElementById('rMin').value);
            const max = parseInt(document.getElementById('rMax').value);
            const res = Logic.randomInt(min, max);
            document.getElementById('resRand').innerText = res;
            document.getElementById('randResult').style.display = 'block';
        },

        calculateInterest: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('iPrincipal').value);
            const r = parseFloat(document.getElementById('iRate').value);
            const t = parseFloat(document.getElementById('iTerm').value);
            const f = parseInt(document.getElementById('iFrequency').value || 1);
            const res = Logic.calculateInterest(p, r, t, f);
            document.getElementById('resITotal').innerText = '$' + res.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resIInt').innerText = '$' + res.interest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('intResult').style.display = 'block';
        },

        calculateSimpleInterest: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('siPrincipal').value);
            const r = parseFloat(document.getElementById('siRate').value);
            const t = parseFloat(document.getElementById('siTerm').value);
            const res = Logic.calculateSimpleInterest(p, r, t);
            document.getElementById('resSITotal').innerText = '$' + res.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resSIInt').innerText = '$' + res.interest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('siResult').style.display = 'block';
        },

        calculateCD: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('cdPrincipal').value);
            const r = parseFloat(document.getElementById('cdRate').value);
            const t = parseFloat(document.getElementById('cdTerm').value); // Months
            const f = parseInt(document.getElementById('cdFreq').value);
            const tx = parseFloat(document.getElementById('cdTax').value || 0);

            const res = Logic.calculateCD(p, t, r, f, tx);

            document.getElementById('resCDTotal').innerText = '$' + res.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resCDInt').innerText = '$' + res.interest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            if (tx > 0) {
                document.getElementById('resCDNetTotal').innerText = '$' + res.netTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
                document.getElementById('cdTaxRow').style.display = 'table-row';
            } else {
                document.getElementById('cdTaxRow').style.display = 'none';
            }
            document.getElementById('cdResult').style.display = 'block';
        },

        calculateDiscount: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('dPrice').value);
            const r = parseFloat(document.getElementById('dRate').value);
            const res = Logic.calculateDiscount(p, r);
            document.getElementById('resDFinal').innerText = '$' + res.finalPrice.toFixed(2);
            document.getElementById('resDSavings').innerText = '$' + res.savings.toFixed(2);
            document.getElementById('dResult').style.display = 'block';
        },

        calculateSalary: function() {
            if (!Logic) return;
            const amount = parseFloat(document.getElementById('sAmount').value);
            const per = document.getElementById('sPer').value;
            const hours = parseFloat(document.getElementById('sHours').value);
            const days = parseFloat(document.getElementById('sDays').value);
            const holidays = parseFloat(document.getElementById('sHolidays').value || 0);
            const vacation = parseFloat(document.getElementById('sVacation').value || 0);

            const res = Logic.calculateSalary(amount, per, hours, days, holidays, vacation);
            
            const fillTable = (data, prefix) => {
                document.getElementById(prefix + 'Annual').innerText = '$' + data.year.toLocaleString(undefined, {maximumFractionDigits:0});
                document.getElementById(prefix + 'Monthly').innerText = '$' + data.month.toLocaleString(undefined, {maximumFractionDigits:0});
                document.getElementById(prefix + 'Weekly').innerText = '$' + data.week.toLocaleString(undefined, {maximumFractionDigits:0});
                document.getElementById(prefix + 'Hourly').innerText = '$' + data.hour.toFixed(2);
            };

            fillTable(res.unadjusted, 'un');
            fillTable(res.adjusted, 'ad');
            document.getElementById('salaryResult').style.display = 'block';
        },

        calculateSalesTax: function() {
            if (!Logic) return;
            const before = parseFloat(document.getElementById('stBefore').value);
            const rate = parseFloat(document.getElementById('stRate').value);
            const after = parseFloat(document.getElementById('stAfter').value);

            let res;
            if (before && rate) {
                res = Logic.calculateSalesTax(before, rate, null);
                document.getElementById('stAfter').value = res.after.toFixed(2);
            } else if (after && rate) {
                res = Logic.calculateSalesTax(null, rate, after);
                document.getElementById('stBefore').value = res.before.toFixed(2);
            } else if (before && after) {
                res = Logic.calculateSalesTax(before, null, after);
                document.getElementById('stRate').value = res.rate.toFixed(2);
            }
            
            if (res && res.tax) {
                document.getElementById('stTaxAmount').innerText = '$' + res.tax.toFixed(2);
                document.getElementById('stResult').style.display = 'block';
            }
        },

        calculateDateInterval: function() {
            if (!Logic) return;
            const d1 = document.getElementById('d1').value;
            const d2 = document.getElementById('d2').value;
            const inc = document.getElementById('dInclude').checked;
            const res = Logic.calculateDateInterval(d1, d2, inc);
            if (res) {
                document.getElementById('resDateDiff').innerText = `${res.years} years, ${res.months} months, ${res.days} days`;
                document.getElementById('resTotalDays').innerText = `${res.totalDays} days`;
                document.getElementById('dateResult').style.display = 'block';
            }
        },

        addSubtractDate: function() {
            if (!Logic) return;
            const start = document.getElementById('adsStart').value;
            const y = parseInt(document.getElementById('adsY').value || 0);
            const m = parseInt(document.getElementById('adsM').value || 0);
            const w = parseInt(document.getElementById('adsW').value || 0);
            const d = parseInt(document.getElementById('adsD').value || 0);
            const op = document.querySelector('input[name="adsOp"]:checked').value;

            const res = Logic.addSubtractDate(start, y, m, w, d, op);
            if (res) {
                document.getElementById('resAdsDate').innerText = res.toDateString();
                document.getElementById('adsResult').style.display = 'block';
            }
        },

        calculateInvestment: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('invPrincipal').value);
            const t = parseFloat(document.getElementById('invTerm').value);
            const r = parseFloat(document.getElementById('invRate').value);
            const c = parseFloat(document.getElementById('invContrib').value);
            const f = parseInt(document.getElementById('invFreq').value);

            const res = Logic.calculateInvestment(p, t, r, c, f);

            document.getElementById('resInvTotal').innerText = '$' + res.totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resInvPrincipal').innerText = '$' + res.totalPrincipal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resInvInterest').innerText = '$' + res.totalInterest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('invResult').style.display = 'block';
        },

        calculateROI: function() {
            if (!Logic) return;
            const invested = parseFloat(document.getElementById('roiInvested').value);
            const returned = parseFloat(document.getElementById('roiReturned').value);
            const years = parseFloat(document.getElementById('roiYears').value || 0);

            const res = Logic.calculateROI(invested, returned, years);

            document.getElementById('resROIProfit').innerText = '$' + res.profit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resROI').innerText = res.roi.toFixed(2) + '%';
            if (res.annualizedROI !== null) {
                document.getElementById('resROIAnn').innerText = res.annualizedROI.toFixed(2) + '%';
                document.getElementById('roiAnnRow').style.display = 'table-row';
            } else {
                document.getElementById('roiAnnRow').style.display = 'none';
            }
            document.getElementById('roiResult').style.display = 'block';
        },

        calculateMargin: function() {
            if (!Logic) return;
            const cost = parseFloat(document.getElementById('mCost').value);
            const revenue = parseFloat(document.getElementById('mRevenue').value);

            const res = Logic.calculateMargin(cost, revenue);

            document.getElementById('resMProfit').innerText = '$' + res.profit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resMMargin').innerText = res.margin.toFixed(2) + '%';
            document.getElementById('resMMarkup').innerText = res.markup.toFixed(2) + '%';
            document.getElementById('marginResult').style.display = 'block';
        },

        calculatePercentError: function() {
            if (!Logic) return;
            const exp = parseFloat(document.getElementById('peExperimental').value);
            const theo = parseFloat(document.getElementById('peTheoretical').value);
            const res = Logic.calculatePercentError(exp, theo);
            document.getElementById('resPE').innerText = res.toFixed(2) + '%';
            document.getElementById('peResult').style.display = 'block';
        }
    };

    // Expose to window
    if (typeof window !== 'undefined') {
        Object.assign(window, Controllers);
    }
    
    // Expose for testing
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = Controllers;
    }

})(typeof self !== 'undefined' ? self : this);
