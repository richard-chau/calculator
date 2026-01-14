// The "Router" and State Manager

const App = {
    currentModule: null,

    init() {
        this.bindNavigation();
        this.loadModule('scientific'); // Default
    },

    bindNavigation() {
        const links = document.querySelectorAll('.nav-item');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('data-target');
                
                // Update Active State
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                this.loadModule(target);
            });
        });
    },

    loadModule(moduleName) {
        const viewContainer = document.getElementById('app-view');
        const titleEl = document.getElementById('page-title');

        // Cleanup previous module if needed
        viewContainer.innerHTML = ''; 

        // Load new content
        switch (moduleName) {
            case 'scientific':
                titleEl.innerText = "Scientific Calculator";
                if (window.ScientificModule) window.ScientificModule.render(viewContainer);
                break;
            case 'mortgage':
                titleEl.innerText = "Mortgage Calculator";
                if (window.MortgageModule) window.MortgageModule.render(viewContainer);
                break;
            case 'bmi':
                titleEl.innerText = "BMI Calculator";
                if (window.BMIModule) window.BMIModule.render(viewContainer);
                break;
            default:
                viewContainer.innerHTML = '<p>Module not found.</p>';
        }
    }
};

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
