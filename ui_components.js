// Light-weight UI Components for Data Visualization

const UIComponents = {
    /**
     * Generate a simple SVG Pie Chart
     * @param {Array} data - [{label: string, value: number, color: string}]
     */
    generatePieChart: function(data) {
        const total = data.reduce((sum, item) => sum + item.value, 0);
        let cumulativePercent = 0;
        
        function getCoordinatesForPercent(percent) {
            const x = Math.cos(2 * Math.PI * percent);
            const y = Math.sin(2 * Math.PI * percent);
            return [x, y];
        }

        let paths = '';
        data.forEach(slice => {
            const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
            cumulativePercent += slice.value / total;
            const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = slice.value / total > 0.5 ? 1 : 0;

            paths += `<path d="M 0 0 L ${startX} ${startY} A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY} Z" fill="${slice.color}"></path>`;
        });

        return `
            <div style="display:flex; align-items:center; gap:20px;">
                <svg viewBox="-1 -1 2 2" style="transform: rotate(-90deg); width:150px; height:150px;">
                    ${paths}
                </svg>
                <div style="font-size:12px;">
                    ${data.map(s => `<div><span style="display:inline-block; width:10px; height:10px; background:${s.fill || s.color}; margin-right:5px;"></span>${s.label}</div>`).join('')}
                </div>
            </div>
        `;
    }
};

if (typeof module !== 'undefined' && module.exports) module.exports = UIComponents;
else window.UIComponents = UIComponents;
