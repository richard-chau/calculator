// Scientific Calculator Module

window.ScientificModule = {
    render(container) {
        container.innerHTML = `
            <div class="sci-calc">
                <div class="sci-display">
                    <div id="sci-history" class="history-line"></div>
                    <div id="sci-current" class="current-line">0</div>
                </div>
                <div class="sci-keys">
                    <!-- Row 1 -->
                    <button class="sci-btn dark" onclick="sciCalc.cmd('deg')">Deg</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('(')">(</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd(')')">)</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('back')">⌫</button>
                    <button class="sci-btn orange" onclick="sciCalc.cmd('clear')">AC</button>
                    
                    <!-- Row 2 -->
                    <button class="sci-btn dark" onclick="sciCalc.cmd('sin')">sin</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('cos')">cos</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('tan')">tan</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('sqrt')">√</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('/')">÷</button>

                    <!-- Row 3 -->
                    <button class="sci-btn" onclick="sciCalc.input('7')">7</button>
                    <button class="sci-btn" onclick="sciCalc.input('8')">8</button>
                    <button class="sci-btn" onclick="sciCalc.input('9')">9</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('log')">log</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('*')">×</button>

                    <!-- Row 4 -->
                    <button class="sci-btn" onclick="sciCalc.input('4')">4</button>
                    <button class="sci-btn" onclick="sciCalc.input('5')">5</button>
                    <button class="sci-btn" onclick="sciCalc.input('6')">6</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('ln')">ln</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('-')">-</button>

                    <!-- Row 5 -->
                    <button class="sci-btn" onclick="sciCalc.input('1')">1</button>
                    <button class="sci-btn" onclick="sciCalc.input('2')">2</button>
                    <button class="sci-btn" onclick="sciCalc.input('3')">3</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('^')">xʸ</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('+')">+</button>

                    <!-- Row 6 -->
                    <button class="sci-btn" onclick="sciCalc.input('0')">0</button>
                    <button class="sci-btn" onclick="sciCalc.input('.')">.</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('pi')">π</button>
                    <button class="sci-btn dark" onclick="sciCalc.cmd('e')">e</button>
                    <button class="sci-btn blue" onclick="sciCalc.solve()">=</button>
                </div>
            </div>
        `;
        this.initLogic();
    },

    initLogic() {
        // Global controller for the HTML onclick events to find
        window.sciCalc = {
            expression: '',
            
            input(val) {
                this.expression += val;
                this.updateDisplay();
            },

            cmd(type) {
                switch(type) {
                    case 'clear':
                        this.expression = '';
                        break;
                    case 'back':
                        this.expression = this.expression.slice(0, -1);
                        break;
                    case 'sin':
                    case 'cos':
                    case 'tan':
                    case 'log':
                    case 'ln':
                    case 'sqrt':
                        this.expression += type + '(';
                        break;
                    default:
                        this.expression += type;
                }
                this.updateDisplay();
            },

            solve() {
                try {
                    // Use math.js evaluate
                    const result = math.evaluate(this.expression);
                    // Update history
                    document.getElementById('sci-history').innerText = this.expression + ' =';
                    // Show result
                    this.expression = String(result); // convert back to string for editing
                    this.updateDisplay();
                } catch (err) {
                    document.getElementById('sci-current').innerText = "Error";
                }
            },

            updateDisplay() {
                const el = document.getElementById('sci-current');
                if (el) el.innerText = this.expression || '0';
            }
        };
    }
};
