const CalculatorLogic = require('../core_logic');

describe('Bandwidth Calculator Logic', () => {
    test('Unit Conversion: 1 MB to bits', () => {
        const res = CalculatorLogic.calculateBandwidth({ type: 'convert', amount: 1, unit: 'MB' });
        expect(res['b']).toBe(8000000);
        expect(res['kb']).toBe(8000);
        expect(res['mb']).toBe(8);
        expect(res['B']).toBe(1000000);
    });

    test('Download Time: 500 MB at 5 Mbps', () => {
        const res = CalculatorLogic.calculateBandwidth({ 
            type: 'download', 
            size: 500, sizeUnit: 'MB', 
            bandwidth: 5, bandwidthUnit: 'mb' 
        });
        // 500 MB = 4000 Mb
        // 4000 Mb / 5 Mbps = 800 seconds
        expect(res.seconds).toBe(800);
    });

    test('Website Bandwidth: 5000 views/day, 500 KB page, redundancy 2', () => {
        const res = CalculatorLogic.calculateBandwidth({
            type: 'website',
            pageViews: 5000,
            pageSize: 500, pageSizeUnit: 'KB',
            period: 'day',
            redundancy: 2
        });
        // 5000 * 500 KB * 2 = 5,000,000 KB = 5,000,000,000 Bytes = 40,000,000,000 bits
        // 40,000,000,000 bits / 86400 seconds approx 462962 bps
        expect(res.bitsPerSecond).toBeCloseTo(462963, 0);
    });
});
