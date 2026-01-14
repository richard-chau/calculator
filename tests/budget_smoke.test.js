const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const filePath = 'file://' + path.resolve('budget-calculator.html');
    
    await page.goto(filePath);
    
    // Check title
    const title = await page.title();
    console.log('Title:', title);
    if (!title.includes('Budget Calculator')) throw new Error('Title mismatch');

    // Click calculate
    await page.click('button.calc-btn');
    
    // Check results
    await page.waitForSelector('#budgetResult', { state: 'visible' });
    const netIncome = await page.textContent('#resNetIncome');
    console.log('Net Income:', netIncome);
    
    if (!netIncome.includes('$4,100.00')) throw new Error('Result mismatch: expected $4,100.00 but got ' + netIncome);

    console.log('Smoke test passed!');
    await browser.close();
})().catch(err => {
    console.error('Smoke test failed:', err);
    process.exit(1);
});
