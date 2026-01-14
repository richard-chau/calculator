const CalculatorLogic = require('../core_logic');

describe('BTU Calculator Logic', () => {
    test('Room BTU calculation - basic', () => {
        const params = {
            ctype: 'room',
            roomsize: 200,
            ceilingheight: 8,
            people: 2,
            roomtype: 'living',
            insulation: 'average',
            sunexposure: 'average',
            climate: 'average'
        };
        const res = CalculatorLogic.calculateBTU(params);
        // 200 * 20 = 4000
        expect(res.btu).toBe(4000);
    });

    test('Room BTU calculation - kitchen and sunny', () => {
        const params = {
            ctype: 'room',
            roomsize: 200,
            ceilingheight: 8,
            people: 2,
            roomtype: 'kitchen',
            insulation: 'average',
            sunexposure: 'sunny',
            climate: 'average'
        };
        const res = CalculatorLogic.calculateBTU(params);
        // (200 * 20 + 4000) * 1.1 = 8800
        expect(res.btu).toBe(8800);
    });

    test('Room BTU calculation - high ceiling and extra people', () => {
        const params = {
            ctype: 'room',
            roomsize: 200,
            ceilingheight: 10,
            people: 4,
            roomtype: 'living',
            insulation: 'average',
            sunexposure: 'average',
            climate: 'average'
        };
        const res = CalculatorLogic.calculateBTU(params);
        // Base = 200 * 20 = 4000
        // Height adj: 4000 * (1 + 2 * 0.1) = 4800
        // People adj: 4800 + (4-2) * 600 = 6000
        expect(res.btu).toBe(6000);
    });

    test('House BTU calculation - heating', () => {
        const params = {
            ctype: 'house',
            width: 20,
            length: 20,
            height: 8,
            insulation: 'average',
            temperature: 20
        };
        const res = CalculatorLogic.calculateBTU(params);
        // Volume = 20 * 20 * 8 = 3200
        // BTU = 3200 * 20 * 0.133 = 8512
        expect(res.btu).toBe(8512);
    });
});
