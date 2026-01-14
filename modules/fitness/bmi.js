// BMI Calculator Module

window.BMIModule = {
    render(container) {
        container.innerHTML = `
            <div class="calculator-form">
                <div class="form-group">
                    <label>Gender</label>
                    <label style="margin-right:15px"><input type="radio" name="gender" value="m" checked> Male</label>
                    <label><input type="radio" name="gender" value="f"> Female</label>
                </div>

                <div class="form-group">
                    <label>Age</label>
                    <input type="number" id="bmi-age" class="form-control" value="25" style="width: 100px;">
                    <span class="input-suffix">ages: 2 - 120</span>
                </div>

                <div class="form-group">
                    <label>Height</label>
                    <div style="display: flex; gap: 10px;">
                        <div class="input-group">
                            <input type="number" id="bmi-feet" class="form-control" value="5">
                            <span class="input-suffix">feet</span>
                        </div>
                        <div class="input-group">
                            <input type="number" id="bmi-inches" class="form-control" value="10">
                            <span class="input-suffix">inches</span>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label>Weight</label>
                    <div class="input-group">
                        <input type="number" id="bmi-weight" class="form-control" value="160">
                        <span class="input-suffix">pounds</span>
                    </div>
                </div>
                
                <button class="btn-submit" onclick="bmiCalc.calculate()">Calculate</button>

                <div id="bmi-result" class="result-box">
                    <h2>BMI = <span id="bmi-val"></span> kg/m²</h2>
                    <p style="font-weight:bold; font-size:1.1rem; color:#666;" id="bmi-status"></p>
                    <hr>
                    <p><small>Healthy BMI range: 18.5 - 25 kg/m²</small></p>
                </div>
            </div>
        `;
        this.initLogic();
    },

    initLogic() {
        window.bmiCalc = {
            calculate() {
                const feet = parseFloat(document.getElementById('bmi-feet').value);
                const inches = parseFloat(document.getElementById('bmi-inches').value);
                const weightLbs = parseFloat(document.getElementById('bmi-weight').value);

                // Convert to metric
                const heightInches = (feet * 12) + inches;
                const heightM = heightInches * 0.0254;
                const weightKg = weightLbs * 0.453592;

                // BMI = kg / m^2
                const bmi = weightKg / (heightM * heightM);
                
                let status = '';
                if (bmi < 18.5) status = 'Underweight';
                else if (bmi < 25) status = 'Normal';
                else if (bmi < 30) status = 'Overweight';
                else status = 'Obese';

                // Display
                document.getElementById('bmi-result').style.display = 'block';
                document.getElementById('bmi-val').innerText = bmi.toFixed(1);
                
                const statusEl = document.getElementById('bmi-status');
                statusEl.innerText = status;
                
                // Color coding
                if (status === 'Normal') statusEl.style.color = 'green';
                else if (status === 'Obese') statusEl.style.color = 'red';
                else statusEl.style.color = 'orange';
            }
        };
    }
};
