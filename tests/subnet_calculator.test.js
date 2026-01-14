const CalculatorLogic = require('../core_logic');

describe('Subnet Calculator Logic', () => {
    test('calculates /24 subnet correctly', () => {
        const res = CalculatorLogic.calculateSubnet('192.168.1.1', '24');
        expect(res.network).toBe('192.168.1.0');
        expect(res.broadcast).toBe('192.168.1.255');
        expect(res.firstHost).toBe('192.168.1.1');
        expect(res.lastHost).toBe('192.168.1.254');
        expect(res.numHosts).toBe(254);
    });

    test('calculates /25 subnet correctly', () => {
        const res = CalculatorLogic.calculateSubnet('192.168.1.130', '25');
        expect(res.network).toBe('192.168.1.128');
        expect(res.broadcast).toBe('192.168.1.255');
        expect(res.numHosts).toBe(126);
    });

    test('handles full subnet mask correctly', () => {
        const res = CalculatorLogic.calculateSubnet('10.0.0.1', '255.255.255.0');
        expect(res.network).toBe('10.0.0.0');
        expect(res.numHosts).toBe(254);
    });
});
