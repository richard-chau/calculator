// Ultra-Light Scientific Calculator Logic
const mathInstance = (typeof math !== 'undefined' && math.create) ? math.create(math.all) : math;

const calc = {
    expression: '',
    lastAnswer: 0,
    mode: 'deg',
    
    init: function() {
        const output = document.getElementById('sciOutPut');
        if(!output) return;
        output.addEventListener('input', (e) => this.expression = e.target.value);
        output.addEventListener('keydown', (e) => {
            if(e.key === 'Enter') { e.preventDefault(); this.solve(); }
        });
        output.focus();
    },

    input: function(val) {
        if(this.expression === '0') this.expression = '';
        this.expression += val;
        this.updateScreen();
    },

    cmd: function(action) {
         switch(action) {
            case 'AC': this.expression = ''; break;
            case 'back': this.expression = this.expression.toString().slice(0, -1); break;
            case 'sin': case 'cos': case 'tan': 
            case 'asin': case 'acos': case 'atan':
            case 'sec': case 'csc': case 'cot':
            case 'log': case 'ln': case 'sqrt': 
            case 'cbrt': case 'exp':
            case 'mod': case 'abs':
                this.expression += action + '('; 
                break;
            case 'sqr': this.expression += '^2'; break;
            case '3': this.expression += '^3'; break;
            case '10^': this.expression += '10^'; break;
            case 'pi': this.expression += 'pi'; break;
            case 'e': this.expression += 'e'; break;
            case 'n!': this.expression += '!'; break;
            case 'E': this.expression += 'e'; break;
            case 'rnd': this.expression += Math.random().toFixed(8); break;
            case 'ans': this.expression += this.lastAnswer; break;
            case 'M+': case 'M-': case 'MC': case 'MR': break; // Memory ops
            case '=': this.solve(); return; // Stop here, don't append '='
            default: this.expression += action;
         }
         this.updateScreen();
    },

    solve: function() {
        try {
            if(!this.expression) return;
            
            // Configure mathjs for deg/rad if possible
            if (mathInstance && mathInstance.config) {
                try {
                    mathInstance.config({
                        angles: this.mode === 'deg' ? 'degree' : 'radian'
                    });
                } catch(e) { /* ignore readonly */ }
            }

            let res = mathInstance.evaluate(this.expression);
            if (typeof res === 'number' && !Number.isInteger(res)) res = parseFloat(res.toFixed(10));
            this.lastAnswer = res;
            document.getElementById('sciInPut').innerText = this.expression + ' =';
            this.expression = String(res);
            this.updateScreen();
        } catch(e) { 
            this.updateScreen("Error"); 
        }
    },

    updateScreen: function(val) {
        const el = document.getElementById('sciOutPut');
        if(el) {
            el.value = val !== undefined ? val : (this.expression || '0');
        }
    },

    toggleMode: function(mode) {
        this.mode = mode;
        const display = document.getElementById('modeDisplay');
        if (mode === 'deg') {
            display.innerText = "Mode: Degree";
        } else {
            display.innerText = "Mode: Radian";
        }
    }
};

window.calc = calc;
window.onload = () => calc.init();