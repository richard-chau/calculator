const math = require('mathjs');

// Mocking the Calculator State for testing logic
const calcState = {
    expression: '',
    lastAnswer: 0,
    evaluate: function(expr) {
        // This mimics the logic in script.js solve()
        try {
            // Replace user-friendly tokens with math.js compatible ones if needed
            // Our script.js does some of this, but math.js handles most.
            // We need to test if math.js handles '5!' directly. Yes it does.
            // We need to test if math.js handles 'sin(90 deg)'.
            return math.evaluate(expr);
        } catch (e) {
            return 'Error';
        }
    }
};

describe('Calculator Clone Functionality Verification', () => {

    // 1. Test Factorial (n!)
    test('Factorial (n!) logic', () => {
        expect(calcState.evaluate('5!')).toBe(120);
        expect(calcState.evaluate('0!')).toBe(1);
    });

    // 2. Test Powers (x^3, 10^x)
    test('Cube (x^3) logic', () => {
        expect(calcState.evaluate('2^3')).toBe(8);
        expect(calcState.evaluate('3^3')).toBe(27);
    });

    test('Power of 10 (10^x) logic', () => {
        // logic: 10^3
        expect(calcState.evaluate('10^3')).toBe(1000);
        expect(calcState.evaluate('10^-1')).toBe(0.1);
    });

    // 3. Test Roots (cbrt, yroot)
    test('Cube Root (3√x) logic', () => {
        expect(calcState.evaluate('cbrt(27)')).toBe(3);
        expect(calcState.evaluate('cbrt(8)')).toBe(2);
    });

    // 4. Test Scientific Notation (EXP)
    test('EXP input (e) logic', () => {
        // User inputs "3e5" for 3 * 10^5
        expect(calcState.evaluate('3e5')).toBe(300000);
        expect(calcState.evaluate('1.5e2')).toBe(150);
    });

    // 5. Test Constants
    test('Constants (pi, e)', () => {
        expect(calcState.evaluate('pi')).toBeCloseTo(3.14159);
        expect(calcState.evaluate('e')).toBeCloseTo(2.71828);
    });

    // 6. Test Trigonometry (Basic Check)
    test('Trigonometry defaults (Rad)', () => {
        // Math.js defaults to Radians
        expect(calcState.evaluate('sin(pi/2)')).toBe(1); 
        expect(calcState.evaluate('cos(0)')).toBe(1);
    });

    test('Reciprocal Trig functions', () => {
        expect(calcState.evaluate('sec(0)')).toBe(1);
        expect(calcState.evaluate('csc(pi/2)')).toBe(1);
        expect(calcState.evaluate('cot(pi/4)')).toBeCloseTo(1);
    });

    test('Mod and Abs functions', () => {
        expect(calcState.evaluate('mod(10, 3)')).toBe(1);
        expect(calcState.evaluate('abs(-5)')).toBe(5);
    });
    
    // Note: 'Ans' logic relies on internal state (this.lastAnswer) which is handled in script.js
});
