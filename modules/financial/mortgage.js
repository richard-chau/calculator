// Mortgage Calculator Module

window.MortgageModule = {
    render(container) {
        container.innerHTML = `
            <div class="calculator-form">
                <div class="form-group">
                    <label>Home Price</label>
                    <div class="input-group">
                        <span style="padding:10px; background:#eee; border:1px solid #ddd; border-right:none;">$</span>
                        <input type="number" id="m-price" class="form-control" value="400000">
                    </div>
                </div>

                <div class="form-group">
                    <label>Down Payment</label>
                    <div class="input-group">
                        <span style="padding:10px; background:#eee; border:1px solid #ddd; border-right:none;">$</span>
                        <input type="number" id="m-down" class="form-control" value="80000">
                        <span class="input-suffix">(20%)</span>
                    </div>
                </div>

                <div class="form-group">
                    <label>Loan Term</label>
                    <div class="input-group">
                        <input type="number" id="m-term" class="form-control" value="30">
                        <span class="input-suffix">years</span>
                    </div>
                </div>

                <div class="form-group">
                    <label>Interest Rate</label>
                    <div class="input-group">
                        <input type="number" id="m-rate" class="form-control" value="3.5" step="0.01">
                        <span class="input-suffix">%</span>
                    </div>
                </div>
                
                <button class="btn-submit" onclick="mortgageCalc.calculate()">Calculate</button>

                <div id="m-result" class="result-box">
                    <h2>Monthly Payment: <span id="m-monthly-val"></span></h2>
                    <p>Total Interest: <span id="m-total-int"></span></p>
                    <p>Total Payment: <span id="m-total-pay"></span></p>
                </div>
            </div>
        `;
        this.initLogic();
    },

    initLogic() {
        window.mortgageCalc = {
            calculate() {
                const P = parseFloat(document.getElementById('m-price').value) - parseFloat(document.getElementById('m-down').value);
                const r = parseFloat(document.getElementById('m-rate').value) / 100 / 12; // Monthly rate
                const n = parseFloat(document.getElementById('m-term').value) * 12; // Total months

                // Formula: M = P[r(1+r)^n]/[(1+r)^n-1]
                
                if (P <= 0 || r <= 0 || n <= 0) return;

                const numerator = P * r * Math.pow(1 + r, n);
                const denominator = Math.pow(1 + r, n) - 1;
                const monthlyPayment = numerator / denominator;

                const totalPayment = monthlyPayment * n;
                const totalInterest = totalPayment - P;

                // Display
                document.getElementById('m-result').style.display = 'block';
                document.getElementById('m-monthly-val').innerText = '$' + monthlyPayment.toFixed(2);
                document.getElementById('m-total-int').innerText = '$' + totalInterest.toFixed(2);
                document.getElementById('m-total-pay').innerText = '$' + totalPayment.toFixed(2);
            }
        };
    }
};
