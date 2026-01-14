const calculators = [
    { name: "Scientific Calculator", url: "scientific-calculator.html", keywords: ["math", "trig", "sin", "cos", "log"] },
    { name: "Mortgage Calculator", url: "mortgage-calculator.html", keywords: ["loan", "home", "interest", "finance"] },
    { name: "Finance Calculator", url: "finance-calculator.html", keywords: ["finance", "tvm", "pv", "fv", "pmt"] },
    { name: "Loan Calculator", url: "loan-calculator.html", keywords: ["finance", "interest", "credit"] },
    { name: "Auto Loan Calculator", url: "auto-loan-calculator.html", keywords: ["car", "vehicle", "finance"] },
    { name: "Interest Calculator", url: "interest-calculator.html", keywords: ["finance", "savings", "compound"] },
    { name: "Compound Interest Calculator", url: "compound-interest-calculator.html", keywords: ["finance", "savings", "interest", "investment"] },
    { name: "Investment Calculator", url: "investment-calculator.html", keywords: ["finance", "savings", "investment", "future value"] },
    { name: "BMI Calculator", url: "bmi-calculator.html", keywords: ["health", "weight", "fitness"] },
    { name: "Calorie Calculator", url: "calorie-calculator.html", keywords: ["health", "diet", "nutrition"] },
    { name: "Body Fat Calculator", url: "body-fat-calculator.html", keywords: ["health", "weight", "fitness"] },
    { name: "Fraction Calculator", url: "fraction-calculator.html", keywords: ["math", "divide"] },
    { name: "Percentage Calculator", url: "percentage-calculator.html", keywords: ["math", "percent"] },
    { name: "Salary Calculator", url: "salary-calculator.html", keywords: ["finance", "income", "pay", "jobs"] },
    { name: "Sales Tax Calculator", url: "sales-tax-calculator.html", keywords: ["finance", "tax", "shopping"] },
    { name: "Random Number Generator", url: "random-number-generator.html", keywords: ["math", "chance"] },
    { name: "Age Calculator", url: "age-calculator.html", keywords: ["other", "date", "birthday"] },
    { name: "Date Calculator", url: "date-calculator.html", keywords: ["other", "days", "calendar"] },
    { name: "Time Calculator", url: "time-calculator.html", keywords: ["other", "hours", "minutes", "seconds", "duration"] },
    { name: "Hours Calculator", url: "hours-calculator.html", keywords: ["other", "work", "time", "duration", "timesheet"] },
    { name: "Subnet Calculator", url: "subnet-calculator.html", keywords: ["other", "network", "ip", "it", "admin"] },
    { name: "Password Generator", url: "password-generator.html", keywords: ["other", "security", "pass", "random"] },
    { name: "Conversion Calculator", url: "conversion-calculator.html", keywords: ["other", "unit", "measure", "metric", "imperial"] }
];

function performSearch() {
    const query = document.getElementById('calcSearch').value.toLowerCase();
    if (!query) return;

    const result = calculators.find(c => 
        c.name.toLowerCase().includes(query) || 
        c.keywords.some(k => k.includes(query))
    );

    if (result) {
        window.location.href = result.url;
    } else {
        alert("No calculator found for: " + query);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('calcSearch');
    
    // Create autocomplete container
    let resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer && searchInput) {
        resultsContainer = document.createElement('div');
        resultsContainer.id = 'searchResults';
        resultsContainer.style.position = 'absolute';
        resultsContainer.style.backgroundColor = 'white';
        resultsContainer.style.border = '1px solid #ddd';
        resultsContainer.style.zIndex = '1000';
        resultsContainer.style.width = searchInput.offsetWidth + 'px'; // Match input width
        resultsContainer.style.maxHeight = '200px';
        resultsContainer.style.overflowY = 'auto';
        resultsContainer.style.display = 'none';
        
        searchInput.parentNode.insertBefore(resultsContainer, searchInput.nextSibling);
        // Ensure parent is relative for absolute positioning
        if (getComputedStyle(searchInput.parentNode).position === 'static') {
            searchInput.parentNode.style.position = 'relative';
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        // Search on Enter
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') performSearch();
        });

        // Autocomplete Logic
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            resultsContainer.innerHTML = '';
            
            if (!val) {
                resultsContainer.style.display = 'none';
                return;
            }

            const matches = calculators.filter(c => 
                c.name.toLowerCase().includes(val) || 
                c.keywords.some(k => k.includes(val))
            );

            if (matches.length > 0) {
                matches.forEach(match => {
                    const div = document.createElement('div');
                    div.textContent = match.name;
                    div.style.padding = '8px';
                    div.style.cursor = 'pointer';
                    div.style.borderBottom = '1px solid #eee';
                    
                    div.addEventListener('mouseover', () => {
                        div.style.backgroundColor = '#f0f0f0';
                    });
                    div.addEventListener('mouseout', () => {
                        div.style.backgroundColor = 'white';
                    });
                    
                    div.addEventListener('click', () => {
                        window.location.href = match.url;
                    });
                    
                    resultsContainer.appendChild(div);
                });
                resultsContainer.style.display = 'block';
                // Adjust width dynamically in case of resize
                resultsContainer.style.width = searchInput.offsetWidth + 'px';
            } else {
                resultsContainer.style.display = 'none';
            }
        });

        // Hide when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target !== searchInput && e.target !== resultsContainer) {
                resultsContainer.style.display = 'none';
            }
        });
    }
});