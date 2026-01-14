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

        calcPChange: function() {
            if (!Logic) return;
            const v1 = parseFloat(document.getElementById('p3Val1').value);
            const v2 = parseFloat(document.getElementById('p3Val2').value);
            const res = Logic.calculatePercentChange(v1, v2);
            if (res === null) {
                alert("Original value cannot be zero.");
                return;
            }
            document.getElementById('valP3').innerText = res.toFixed(2);
            document.getElementById('resP3').style.display = 'block';
        },

        calcPDifference: function() {
            if (!Logic) return;
            const v1 = parseFloat(document.getElementById('p4Val1').value);
            const v2 = parseFloat(document.getElementById('p4Val2').value);
            const res = Logic.calculatePercentDifference(v1, v2);
            document.getElementById('valP4').innerText = res.toFixed(2);
            document.getElementById('resP4').style.display = 'block';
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
        },

        calculateArea: function() {
            if (!Logic) return;
            const shape = document.getElementById('shapeSelect').value;
            const p1 = parseFloat(document.getElementById('p1').value) || 0;
            const p2 = parseFloat(document.getElementById('p2').value) || 0;
            const p3 = parseFloat(document.getElementById('p3').value) || 0;
            
            const res = Logic.calculateArea(shape, p1, p2, p3);
            
            document.getElementById('resArea').innerText = res.toFixed(4);
            document.getElementById('resultBox').style.display = 'block';
        },

        calculateVolume: function() {
            if (!Logic) return;
            const shape = document.getElementById('shapeSelect').value;
            const p1 = parseFloat(document.getElementById('p1').value) || 0;
            const p2 = parseFloat(document.getElementById('p2').value) || 0;
            const p3 = parseFloat(document.getElementById('p3').value) || 0;
            
            const res = Logic.calculateVolume(shape, p1, p2, p3);
            
            document.getElementById('resVolume').innerText = res.toFixed(4);
            document.getElementById('resultBox').style.display = 'block';
        },

        calculateZScore: function() {
            if (!Logic) return;
            const val = parseFloat(document.getElementById('zValue').value);
            const mean = parseFloat(document.getElementById('zMean').value);
            const stdDev = parseFloat(document.getElementById('zStdDev').value);
            
            const res = Logic.calculateZScore(val, mean, stdDev);
            
            if (res === null) {
                alert("Standard deviation cannot be zero.");
                return;
            }
            
            document.getElementById('resZScore').innerText = res.toFixed(4);
            document.getElementById('zResult').style.display = 'block';
        },

        calculateTime: function() {
            if (!Logic) return;
            const h1 = parseInt(document.getElementById('tH1').value || 0);
            const m1 = parseInt(document.getElementById('tM1').value || 0);
            const s1 = parseInt(document.getElementById('tS1').value || 0);
            const h2 = parseInt(document.getElementById('tH2').value || 0);
            const m2 = parseInt(document.getElementById('tM2').value || 0);
            const s2 = parseInt(document.getElementById('tS2').value || 0);
            const op = document.getElementById('tOp').value;

            const res = Logic.calculateTime(h1, m1, s1, h2, m2, s2, op);
            
            let resStr = `${res.hours} hours, ${res.minutes} minutes, ${res.seconds} seconds`;
            if (res.negative) resStr = "-" + resStr;
            
            document.getElementById('resTime').innerText = resStr;
            document.getElementById('resTotalSeconds').innerText = res.totalSeconds + " seconds";
            document.getElementById('timeResult').style.display = 'block';
        },

        calculateHours: function() {
            if (!Logic) return;
            const h1 = document.getElementById('hH1').value;
            const m1 = document.getElementById('hM1').value;
            const p1 = document.getElementById('hP1').value;
            const h2 = document.getElementById('hH2').value;
            const m2 = document.getElementById('hM2').value;
            const p2 = document.getElementById('hP2').value;

            const res = Logic.calculateHours(h1, m1, p1, h2, m2, p2);
            
            document.getElementById('resHours').innerText = `${res.hours} hours and ${res.minutes} minutes`;
            document.getElementById('resTotalHours').innerText = res.totalHours.toFixed(2) + " hours";
            document.getElementById('hoursResult').style.display = 'block';
        },

        calculateSubnet: function() {
            if (!Logic) return;
            const ip = document.getElementById('sIP').value;
            const mask = document.getElementById('sMask').value;

            const res = Logic.calculateSubnet(ip, mask);
            
            document.getElementById('resNet').innerText = res.network;
            document.getElementById('resBroad').innerText = res.broadcast;
            document.getElementById('resFirst').innerText = res.firstHost;
            document.getElementById('resLast').innerText = res.lastHost;
            document.getElementById('resHosts').innerText = res.numHosts.toLocaleString();
            document.getElementById('subnetResult').style.display = 'block';
        },

        generatePassword: function() {
            if (!Logic) return;
            const length = parseInt(document.getElementById('pgLength').value);
            const upper = document.getElementById('pgUpper').checked;
            const lower = document.getElementById('pgLower').checked;
            const nums = document.getElementById('pgNumbers').checked;
            const syms = document.getElementById('pgSymbols').checked;

            const res = Logic.generatePassword(length, upper, lower, nums, syms);
            
            document.getElementById('resPassword').innerText = res;
            document.getElementById('passwordResult').style.display = 'block';
        },

        calculateConversion: function() {
            if (!Logic) return;
            const type = document.getElementById('convType').value;
            const val = parseFloat(document.getElementById('convVal').value);
            const from = document.getElementById('convFrom').value;
            const to = document.getElementById('convTo').value;

            const res = Logic.convertUnits(val, from, to, type);
            
            document.getElementById('resConv').innerText = `${val} ${from} = ${res.toFixed(4)} ${to}`;
            document.getElementById('convResult').style.display = 'block';
        },

        calculateMortgagePayoff: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('mpPrice').value);
            const d = parseFloat(document.getElementById('mpDown').value);
            const r = parseFloat(document.getElementById('mpRate').value);
            const t = parseFloat(document.getElementById('mpTerm').value);
            const e = parseFloat(document.getElementById('mpExtra').value);

            const res = Logic.calculateMortgagePayoff(p, d, r, t, e);

            document.getElementById('resMPTime').innerText = res.accelerated.monthsTaken + " months (" + (res.accelerated.monthsTaken/12).toFixed(1) + " years)";
            document.getElementById('resMPSavingsInt').innerText = '$' + res.savings.interest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resMPSavingsTime').innerText = res.savings.months + " months (" + res.savings.years.toFixed(1) + " years)";
            document.getElementById('mpResult').style.display = 'block';
        },

        calculateVAT: function() {
            if (!Logic) return;
            const amount = parseFloat(document.getElementById('vAmount').value);
            const rate = parseFloat(document.getElementById('vRate').value);
            const type = document.querySelector('input[name="vType"]:checked').value;

            const res = Logic.calculateVAT(amount, rate, type);

            document.getElementById('resVNet').innerText = '$' + res.net.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resVVAT').innerText = '$' + res.vat.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resVGross').innerText = '$' + res.gross.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('vatResult').style.display = 'block';
        },

        calculateSavings: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('sPrincipal').value);
            const t = parseFloat(document.getElementById('sTerm').value);
            const r = parseFloat(document.getElementById('sRate').value);
            const c = parseFloat(document.getElementById('sContrib').value || 0);
            const tax = parseFloat(document.getElementById('sTax').value || 0);
            const inflation = parseFloat(document.getElementById('sInflation').value || 0);

            const res = Logic.calculateSavings(p, t, r, c, tax, inflation);

            document.getElementById('resSTotal').innerText = '$' + res.totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resSPrincipal').innerText = '$' + res.totalPrincipal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resSInterest').innerText = '$' + res.totalInterest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resSReal').innerText = '$' + res.realValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('sResult').style.display = 'block';
        },

        calculateCompoundInterest: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('ciPrincipal').value);
            const t = parseFloat(document.getElementById('ciTerm').value);
            const r = parseFloat(document.getElementById('ciRate').value);
            const c = parseFloat(document.getElementById('ciContrib').value || 0);
            const cf = parseInt(document.getElementById('ciContribFreq').value);
            const ifreq = parseInt(document.getElementById('ciInterestFreq').value);

            const res = Logic.calculateCompoundInterest(p, t, r, c, cf, ifreq);
            
            document.getElementById('resCITotal').innerText = '$' + res.totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resCIPrincipal').innerText = '$' + res.totalPrincipal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resCIInterest').innerText = '$' + res.totalInterest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('ciResult').style.display = 'block';
        },

        calculateTVM: function() {
            if (!Logic) return;
            const n = parseFloat(document.getElementById('tvmN').value);
            const i = parseFloat(document.getElementById('tvmI').value);
            const pv = parseFloat(document.getElementById('tvmPV').value);
            const pmt = parseFloat(document.getElementById('tvmPMT').value);
            const fv = parseFloat(document.getElementById('tvmFV').value);
            const type = parseInt(document.getElementById('tvmType').value);
            const solveFor = document.getElementById('tvmSolveFor').value;

            const res = Logic.calculateTVM(n, i, pv, pmt, fv, solveFor, type);
            
            // Update the solved field
            let fieldId;
            if (solveFor === 'fv') fieldId = 'tvmFV';
            else if (solveFor === 'pv') fieldId = 'tvmPV';
            else if (solveFor === 'pmt') fieldId = 'tvmPMT';
            else if (solveFor === 'n') fieldId = 'tvmN';
            
            if (fieldId) {
                document.getElementById(fieldId).value = res.toFixed(2);
                document.getElementById(fieldId).style.backgroundColor = '#ffffcc';
            }
        },

        runPregnancyCalc: function() {
            if (!Logic) return;
            const lmp = document.getElementById('lmpDate').value;
            const res = Logic.calculatePregnancy(lmp);
            if (!res) return;
            document.getElementById('pregResult').style.display = 'block';
            document.getElementById('resDue').innerText = res.dueDate.toDateString();
            document.getElementById('resProgress').innerText = res.currentProgress.weeks + " weeks, " + res.currentProgress.days + " days";
            document.getElementById('resTrimester').innerText = res.trimester;
        },

        runConceptionCalc: function() {
            if (!Logic) return;
            const type = document.getElementById('calcType').value;
            const date = document.getElementById('inputDate').value;
            const res = Logic.calculatePregnancyConception(date, type);
            if (!res) return;
            document.getElementById('resultBox').style.display = 'block';
            document.getElementById('resDate').innerText = res.conceptionDate.toDateString();
            document.getElementById('resRange').innerText = res.conceptionRange[0].toDateString() + " - " + res.conceptionRange[1].toDateString();
        },

        runDueDateCalc: function() {
            if (!Logic) return;
            const type = document.getElementById('calcType').value;
            const date = document.getElementById('inputDate').value;
            const res = Logic.calculatePregnancy(date, type);
            if (!res) return;
            document.getElementById('resultBox').style.display = 'block';
            document.getElementById('resDue').innerText = res.dueDate.toDateString();
            document.getElementById('resConception').innerText = res.conceptionDate.toDateString();
            document.getElementById('resProgress').innerText = res.currentProgress.weeks + " weeks, " + res.currentProgress.days + " days";
            document.getElementById('resTrimester').innerText = res.trimester;
        },

        runStats: function() {
            if (!Logic) return;
            const input = document.getElementById('statInput').value;
            const nums = input.split(/[\s,]+/).map(n => parseFloat(n)).filter(n => !isNaN(n));
            if (nums.length === 0) return;
            const res = Logic.calculateStatistics(nums);
            document.getElementById('resCount').innerText = res.count;
            document.getElementById('resSum').innerText = res.sum;
            document.getElementById('resMean').innerText = res.mean.toFixed(4);
            document.getElementById('resMedian').innerText = res.median;
            document.getElementById('resMode').innerText = Array.isArray(res.mode) ? res.mode.join(', ') : res.mode;
            document.getElementById('resRange').innerText = res.range;
            document.getElementById('resMin').innerText = res.min;
            document.getElementById('resMax').innerText = res.max;
            document.getElementById('statResult').style.display = 'block';
        },

        calculateStandardDeviation: function() {
            if (!Logic) return;
            const input = document.getElementById('sdInput').value;
            const nums = input.split(/[\s,]+/).map(n => parseFloat(n)).filter(n => !isNaN(n));
            if (nums.length === 0) return;
            const res = Logic.calculateStandardDeviation(nums);
            document.getElementById('resMean').innerText = res.mean.toFixed(4);
            document.getElementById('resSD').innerText = res.stdDev.toFixed(4);
            document.getElementById('resSampleSD').innerText = res.sampleStdDev.toFixed(4);
            document.getElementById('resCount').innerText = res.count;
            document.getElementById('resSum').innerText = res.sum;
            document.getElementById('sdResult').style.display = 'block';
        },

        calculateGPA: function() {
            if (!Logic) return;
            const grades = document.querySelectorAll('.grade-sel');
            const credits = document.querySelectorAll('.credit-input');
            const courses = [];
            for (let i = 0; i < grades.length; i++) {
                courses.push({ grade: grades[i].value, credits: credits[i].value });
            }
            const res = Logic.calculateGPA(courses);
            document.getElementById('resGPA').innerText = res.toFixed(2);
            document.getElementById('gpaResult').style.display = 'block';
        },

        calculateGrade: function() {
            if (!Logic) return;
            const scores = document.getElementsByClassName('g-score');
            const weights = document.getElementsByClassName('g-weight');
            const grades = [];
            for (let i = 0; i < scores.length; i++) {
                grades.push({ score: scores[i].value, weight: weights[i].value });
            }
            const res = Logic.calculateGrade(grades);
            document.getElementById('resAvg').innerText = res.average.toFixed(2) + '%';
            document.getElementById('resWeight').innerText = res.totalWeight.toFixed(0);
            document.getElementById('gResult').style.display = 'block';
        },

        calculateConcrete: function() {
            if (!Logic) return;
            const l = parseFloat(document.getElementById('cLen').value);
            const w = parseFloat(document.getElementById('cWid').value);
            const t = parseFloat(document.getElementById('cThick').value);
            const res = Logic.calculateConcrete(l, w, t);
            document.getElementById('resVolFt').innerText = res.volumeFt3.toFixed(2);
            document.getElementById('resVolYd').innerText = res.volumeYd3.toFixed(2);
            document.getElementById('res80').innerText = res.bags80lb;
            document.getElementById('res60').innerText = res.bags60lb;
            document.getElementById('cResult').style.display = 'block';
        },

        calculateTriangle: function() {
            if (!Logic) return;
            const a = parseFloat(document.getElementById('sideA').value);
            const b = parseFloat(document.getElementById('sideB').value);
            const c = parseFloat(document.getElementById('sideC').value);
            const res = Logic.calculateTriangle(a, b, c, 'sss');
            if (res) {
                document.getElementById('resArea').innerText = res.area.toFixed(4);
                document.getElementById('resPeri').innerText = res.perimeter.toFixed(4);
                document.getElementById('resAngleA').innerText = res.angles[0].toFixed(2);
                document.getElementById('resAngleB').innerText = res.angles[1].toFixed(2);
                document.getElementById('resAngleC').innerText = res.angles[2].toFixed(2);
                document.getElementById('triResult').style.display = 'block';
            } else {
                alert("Invalid triangle side lengths.");
            }
        },

        calculateRentVsBuy: function() {
            if (!Logic) return;
            const params = {
                stayYears: document.getElementById('stayYears').value,
                homePrice: document.getElementById('homePrice').value,
                downPayment: document.getElementById('downPayment').value,
                interestRate: document.getElementById('interestRate').value,
                loanTerm: document.getElementById('loanTerm').value,
                propertyTaxRate: document.getElementById('propertyTaxRate').value,
                maintenanceRate: document.getElementById('maintenanceRate').value,
                homeInsurance: document.getElementById('homeInsurance').value,
                appreciationRate: document.getElementById('appreciationRate').value,
                buyingClosingCosts: document.getElementById('buyingClosingCosts').value,
                sellingClosingCosts: document.getElementById('sellingClosingCosts').value,
                monthlyRent: document.getElementById('monthlyRent').value,
                rentInsurance: document.getElementById('rentInsurance').value,
                rentInflationRate: document.getElementById('rentInflationRate').value,
                investmentReturnRate: document.getElementById('investmentReturnRate').value
            };

            const result = Logic.calculateRentVsBuy(params);

            document.getElementById('resBuyNetCost').innerText = '$' + result.buyNetCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resRentNetCost').innerText = '$' + result.rentNetCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resBetter').innerText = result.better;
            document.getElementById('resBetter').style.color = result.better === 'Buy' ? 'green' : 'blue';
            document.getElementById('resDifference').innerText = '$' + result.difference.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            
            document.getElementById('rbResult').style.display = 'block';
            
            if (root.UIComponents && root.UIComponents.generatePieChart) {
                const chartHtml = root.UIComponents.generatePieChart([
                    { label: 'Buy Net Cost', value: Math.max(0, result.buyNetCost), color: '#0052cc' },
                    { label: 'Rent Net Cost', value: Math.max(0, result.rentNetCost), color: '#ff9933' }
                ]);
                document.getElementById('rbChartContainer').innerHTML = chartHtml;
            }
        },

        calculateHouseAffordability: function() {
            if (!Logic) return;
            const annualIncome = parseFloat(document.getElementById('haIncome').value);
            const downPayment = parseFloat(document.getElementById('haDown').value);
            const monthlyDebts = parseFloat(document.getElementById('haDebts').value);
            const interestRate = parseFloat(document.getElementById('haRate').value);
            const loanTerm = parseFloat(document.getElementById('haTerm').value);
            const propertyTax = parseFloat(document.getElementById('haTax').value);
            const insurance = parseFloat(document.getElementById('haInsurance').value);

            const result = Logic.calculateHouseAffordability(annualIncome, downPayment, monthlyDebts, interestRate, loanTerm, propertyTax, insurance);

            if (result.error) {
                document.getElementById('resAffordable').innerText = "Not Affordable";
                alert(result.error);
            } else {
                document.getElementById('resAffordable').innerText = '$' + result.affordablePrice.toLocaleString(undefined, {maximumFractionDigits: 0});
                document.getElementById('resMaxPI').innerText = '$' + result.maxMonthlyPI.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            }
            document.getElementById('haResult').style.display = 'block';
        },

        calculateDTI: function() {
            if (!Logic) return;
            const income = parseFloat(document.getElementById('dtiIncome').value);
            const housing = parseFloat(document.getElementById('dtiHousing').value);
            const car = parseFloat(document.getElementById('dtiCar').value);
            const student = parseFloat(document.getElementById('dtiStudent').value);
            const credit = parseFloat(document.getElementById('dtiCredit').value);
            const other = parseFloat(document.getElementById('dtiOther').value);

            const result = Logic.calculateDTI(income, housing, car, student, credit, other);

            if (result.error) {
                alert(result.error);
            } else {
                document.getElementById('resFrontDTI').innerText = result.frontEndDTI.toFixed(1) + '%';
                document.getElementById('resBackDTI').innerText = result.backEndDTI.toFixed(1) + '%';
                
                let status = "Excellent";
                let color = "green";
                if (result.backEndDTI > 43) { status = "High"; color = "red"; }
                else if (result.backEndDTI > 36) { status = "Moderate"; color = "orange"; }
                
                document.getElementById('resDTIStatus').innerText = status;
                document.getElementById('resDTIStatus').style.color = color;
            }
            document.getElementById('dtiResult').style.display = 'block';
        },

        calculateRefinance: function() {
            if (!Logic) return;
            const balance = parseFloat(document.getElementById('refBalance').value);
            const curRate = parseFloat(document.getElementById('refCurRate').value);
            const remTerm = parseFloat(document.getElementById('refRemTerm').value);
            const newRate = parseFloat(document.getElementById('refNewRate').value);
            const newTerm = parseFloat(document.getElementById('refNewTerm').value);
            const costs = parseFloat(document.getElementById('refCosts').value);

            const result = Logic.calculateRefinance(balance, curRate, remTerm, newRate, newTerm, costs);

            document.getElementById('resRefCurPay').innerText = '$' + result.currentMonthlyPI.toFixed(2);
            document.getElementById('resRefNewPay').innerText = '$' + result.newMonthlyPI.toFixed(2);
            document.getElementById('resRefSavings').innerText = '$' + result.monthlySavings.toFixed(2);
            document.getElementById('resRefTotalSavings').innerText = '$' + result.totalInterestSavings.toFixed(2);
            document.getElementById('resRefBreakEven').innerText = result.breakEvenMonths === Infinity ? "Never" : result.breakEvenMonths.toFixed(1) + " months";
            
            document.getElementById('refResult').style.display = 'block';
        },

        calculateRentAffordability: function() {
            if (!Logic) return;
            const income = parseFloat(document.getElementById('raIncome').value);
            const percent = parseFloat(document.getElementById('raPercent').value);

            const result = Logic.calculateRentAffordability(income, percent);

            document.getElementById('resAffordableRent').innerText = '$' + result.affordableRent.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
            document.getElementById('resAnnualRent').innerText = '$' + result.annualRent.toLocaleString(undefined, {minimumFractionDigits: 0});
            
            document.getElementById('raResult').style.display = 'block';
        },

        calculateAPR: function() {
            if (!Logic) return;
            const amount = parseFloat(document.getElementById('aprAmount').value);
            const rate = parseFloat(document.getElementById('aprRate').value);
            const term = parseFloat(document.getElementById('aprTerm').value);
            const fees = parseFloat(document.getElementById('aprFees').value);

            const result = Logic.calculateAPR(amount, rate, term, fees);

            document.getElementById('resAprMonthly').innerText = '$' + result.monthlyPayment.toFixed(2);
            document.getElementById('resAprResult').innerText = result.apr.toFixed(3) + '%';
            
            document.getElementById('aprResultBox').style.display = 'block';
        },

        calculateRepayment: function() {
            if (!Logic) return;
            const balance = parseFloat(document.getElementById('rBalance').value);
            const rate = parseFloat(document.getElementById('rRate').value);
            const type = document.getElementById('rType').value;
            const term = parseFloat(document.getElementById('rTerm').value);
            const payment = parseFloat(document.getElementById('rPayment').value);

            const res = Logic.calculatePayment(type, balance, term, rate, payment);

            if (res.error) {
                alert(res.error);
                return;
            }

            if (type === 'payment') {
                document.getElementById('resLabel').innerText = "Monthly Payment:";
                document.getElementById('resValue').innerText = '$' + res.payment.toFixed(2);
                document.getElementById('resTotalInterest').innerText = '$' + res.interest.toFixed(2);
                document.getElementById('resTotalPayoff').innerText = '$' + res.total.toFixed(2);
            } else {
                document.getElementById('resLabel').innerText = "Loan Term:";
                document.getElementById('resValue').innerText = res.term.toFixed(1) + " years";
                document.getElementById('resTotalInterest').innerText = '$' + res.interest.toFixed(2);
                document.getElementById('resTotalPayoff').innerText = '$' + res.total.toFixed(2);
            }
            document.getElementById('repaymentResult').style.display = 'block';
        },

        calculateRentalProperty: function() {
            if (!Logic) return;
            const params = {
                price: document.getElementById('rpPrice').value,
                down: document.getElementById('rpDown').value,
                rate: document.getElementById('rpRate').value,
                term: document.getElementById('rpTerm').value,
                closing: document.getElementById('rpClosing').value,
                repairs: document.getElementById('rpRepairs').value,
                monthlyRent: document.getElementById('rpRent').value,
                vacancy: document.getElementById('rpVacancy').value,
                management: document.getElementById('rpManagement').value,
                annualTax: document.getElementById('rpTax').value,
                annualInsurance: document.getElementById('rpInsurance').value,
                annualHOA: document.getElementById('rpHOA').value,
                annualMaintenance: document.getElementById('rpMaint').value,
                annualOther: document.getElementById('rpOther').value
            };

            const res = Logic.calculateRentalProperty(params);

            document.getElementById('resRPInvestment').innerText = '$' + res.totalInitialInvestment.toLocaleString();
            document.getElementById('resRPMortgage').innerText = '$' + res.monthlyMortgage.toFixed(2);
            document.getElementById('resRPCashFlow').innerText = '$' + res.monthlyCashFlow.toFixed(2);
            document.getElementById('resRPNOI').innerText = '$' + res.annualNOI.toLocaleString();
            document.getElementById('resRPCapRate').innerText = res.capRate.toFixed(2) + '%';
            document.getElementById('resRPCashOnCash').innerText = res.cashOnCash.toFixed(2) + '%';
            
            document.getElementById('rpResult').style.display = 'block';
        },

        calculateMacro: function() {
            if (!Logic) return;
            const age = parseFloat(document.getElementById('mAge').value);
            const feet = parseFloat(document.getElementById('mFeet').value);
            const inches = parseFloat(document.getElementById('mInches').value);
            const lbs = parseFloat(document.getElementById('mWeight').value);
            const gender = document.querySelector('input[name="mGender"]:checked').value;
            const activity = document.getElementById('mActivity').value;
            const goal = document.getElementById('mGoal').value;

            const res = Logic.calculateMacro(age, gender, feet, inches, lbs, activity, goal);

            document.getElementById('resMacroCalories').innerText = Math.round(res.calories);
            document.getElementById('resMacroProtein').innerText = Math.round(res.protein) + 'g';
            document.getElementById('resMacroFat').innerText = Math.round(res.fat) + 'g';
            document.getElementById('resMacroCarbs').innerText = Math.round(res.carbs) + 'g';
            
            document.getElementById('macroResult').style.display = 'block';
        },

        calculateBMR: function() {
            if (!Logic) return;
            const age = parseFloat(document.getElementById('age').value);
            const gender = document.querySelector('input[name="gender"]:checked').value;
            const hFt = parseFloat(document.getElementById('hFt').value);
            const hIn = parseFloat(document.getElementById('hIn').value);
            const weight = parseFloat(document.getElementById('weight').value);
            
            const res = Logic.calculateCalories(age, gender, hFt, hIn, weight);

            document.getElementById('resBMR').innerText = Math.round(res.bmr).toLocaleString();
            document.getElementById('bmrResult').style.display = 'block';
        },

        calculateIdealWeight: function() {
            if (!Logic) return;
            const gender = document.querySelector('input[name="gender"]:checked').value;
            const feet = parseFloat(document.getElementById('feet').value) || 0;
            const inches = parseFloat(document.getElementById('inches').value) || 0;
            
            const res = Logic.calculateIdealWeight(gender, feet, inches);
            
            document.getElementById('resDevine').innerText = res.devine.toFixed(1);
            document.getElementById('resRobinson').innerText = res.robinson.toFixed(1);
            document.getElementById('resMiller').innerText = res.miller.toFixed(1);
            document.getElementById('resHamwi').innerText = res.hamwi.toFixed(1);
            
            document.getElementById('result').style.display = 'block';
        },

        calculatePace: function() {
            if (!Logic) return;
            const timeH = parseFloat(document.getElementById('tH').value) || 0;
            const timeM = parseFloat(document.getElementById('tM').value) || 0;
            const timeS = parseFloat(document.getElementById('tS').value) || 0;
            const dist = parseFloat(document.getElementById('dist').value) || 0;
            const unit = document.getElementById('distUnit').value;
            
            const totalSeconds = timeH * 3600 + timeM * 60 + timeS;
            const res = Logic.calculatePace(totalSeconds, dist, unit);
            
            document.getElementById('resPace').innerText = res.paceMin + ":" + res.paceSec.toString().padStart(2, '0');
            const resUnitEl = document.getElementById('resUnit');
            if (resUnitEl) resUnitEl.innerText = unit === 'miles' ? 'mile' : 'km';
            document.getElementById('paceResult').style.display = 'block';
        },

        calculateAmortization: function() {
            if (!Logic) return;
            const A = parseFloat(document.getElementById('lAmount').value);
            const T = parseFloat(document.getElementById('lTerm').value);
            const R = parseFloat(document.getElementById('lRate').value);
            
            const res = Logic.calculateLoan(A, R, T);

            document.getElementById('resMonthly').innerText = '$' + res.monthly.toFixed(2);
            document.getElementById('resInterest').innerText = '$' + res.totalInterest.toFixed(2);
            document.getElementById('resTotal').innerText = '$' + res.totalPayment.toFixed(2);
            
            if (root.UIComponents && root.UIComponents.generatePieChart) {
                const chartHtml = root.UIComponents.generatePieChart([
                    { label: 'Principal', value: A, color: '#0052cc' },
                    { label: 'Interest', value: res.totalInterest, color: '#ff9933' }
                ]);
                const pieContainer = document.getElementById('pieChartContainer');
                if (pieContainer) pieContainer.innerHTML = chartHtml;
            }

            const tbody = document.getElementById('scheduleBody');
            if (tbody) {
                tbody.innerHTML = res.schedule.filter((_, i) => i % 12 === 0 || i === res.schedule.length - 1).map(row => `
                    <tr>
                        <td align="center">${row.month}</td>
                        <td>$${row.interest.toFixed(2)}</td>
                        <td>$${row.principal.toFixed(2)}</td>
                        <td>$${row.balance.toFixed(2)}</td>
                    </tr>
                `).join('') + `<tr><td colspan="4" style="text-align:center; font-size:12px; color:#999;">Showing annual milestones.</td></tr>`;
            }

            const visualArea = document.getElementById('visualArea');
            if (visualArea) visualArea.style.display = 'block';
            document.getElementById('lResult').style.display = 'block';
            const scheduleArea = document.getElementById('scheduleArea');
            if (scheduleArea) scheduleArea.style.display = 'block';
        },

        calculateInterestRate: function() {
            if (!Logic) return;
            const p = parseFloat(document.getElementById('p').value);
            const a = parseFloat(document.getElementById('a').value);
            const t = parseFloat(document.getElementById('t').value);
            const f = parseFloat(document.getElementById('f').value);
            
            const rate = Logic.calculateInterestRate(p, a, t, f);
            document.getElementById('resRate').innerText = rate.toFixed(3);
            document.getElementById('result').style.display = 'block';
        },

        calculateTax: function() {
            if (!Logic) return;
            const income = parseFloat(document.getElementById('tIncome').value);
            const status = document.getElementById('tStatus').value;

            const res = Logic.calculateIncomeTax(income, status);

            document.getElementById('tResult').style.display = 'block';
            document.getElementById('resTax').innerText = '$' + res.tax.toLocaleString(undefined, {maximumFractionDigits: 0});
            document.getElementById('resTaxable').innerText = '$' + res.taxableIncome.toLocaleString(undefined, {maximumFractionDigits: 0});
            document.getElementById('resRate').innerText = res.effectiveRate.toFixed(2) + "%";
            document.getElementById('resTakeHome').innerText = '$' + res.takeHome.toLocaleString(undefined, {maximumFractionDigits: 0});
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
