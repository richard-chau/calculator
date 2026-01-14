/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('Search Autocomplete', () => {
    let searchScript;

    beforeAll(() => {
        // Load the script content
        searchScript = fs.readFileSync(path.resolve(__dirname, '../search.js'), 'utf8');
    });

    beforeEach(() => {
        // Reset DOM
        document.body.innerHTML = `
            <div id="searchbox" style="position:relative">
                <input type="text" id="calcSearch" placeholder="Search...">
                <button id="searchBtn">Search</button>
            </div>
        `;
        
        // Execute the script to attach listeners
        // We use eval here to simulate the script running in the global scope
        // This is a common pattern for testing vanilla JS scripts in Jest without modules
        eval(searchScript);
        
        // Manually trigger DOMContentLoaded since we are late to the party
        const event = new Event('DOMContentLoaded');
        document.dispatchEvent(event);
    });

    test('creates results container on load', () => {
        const resultsContainer = document.getElementById('searchResults');
        expect(resultsContainer).toBeTruthy();
        expect(resultsContainer.style.display).toBe('none');
    });

    test('shows results when typing matches', () => {
        const input = document.getElementById('calcSearch');
        const resultsContainer = document.getElementById('searchResults');

        input.value = 'Mortgage';
        input.dispatchEvent(new Event('input'));

        expect(resultsContainer.style.display).toBe('block');
        expect(resultsContainer.children.length).toBeGreaterThan(0);
        expect(resultsContainer.children[0].textContent).toBe('Mortgage Calculator');
    });

    test('shows results for keywords', () => {
        const input = document.getElementById('calcSearch');
        const resultsContainer = document.getElementById('searchResults');

        input.value = 'home'; // keyword for Mortgage Calculator
        input.dispatchEvent(new Event('input'));

        expect(resultsContainer.style.display).toBe('block');
        expect(resultsContainer.innerHTML).toContain('Mortgage Calculator');
    });

    test('hides results when no match', () => {
        const input = document.getElementById('calcSearch');
        const resultsContainer = document.getElementById('searchResults');

        input.value = 'Supercalifragilistic';
        input.dispatchEvent(new Event('input'));

        expect(resultsContainer.style.display).toBe('none');
    });

    test('hides results when clicking outside', () => {
        const input = document.getElementById('calcSearch');
        const resultsContainer = document.getElementById('searchResults');

        // Show it first
        input.value = 'loan';
        input.dispatchEvent(new Event('input'));
        expect(resultsContainer.style.display).toBe('block');

        // Click outside
        document.body.click();
        expect(resultsContainer.style.display).toBe('none');
    });
});
