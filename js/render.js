// Dynamic content rendering from data structure
// Ensures scalability and maintainability

(function() {
    'use strict';
    
    // Wait for DOM and data to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    function init() {
        if (typeof PLANETS_DATA === 'undefined') {
            console.error('Planet data not loaded');
            return;
        }
        
        renderPlanets();
        renderNavigation();
    }
    
    /**
     * Render all planet sections dynamically
     */
    function renderPlanets() {
        const container = document.getElementById('planets-container');
        if (!container) return;
        
        const fragment = document.createDocumentFragment();
        
        PLANETS_DATA.forEach((planet, index) => {
            // Add nebula bridge before each section except the first one
            if (index > 0) {
                const bridge = document.createElement('div');
                bridge.className = 'nebula-bridge';
                fragment.appendChild(bridge);
            }
            
            const section = createPlanetSection(planet, index);
            fragment.appendChild(section);
        });
        
        container.appendChild(fragment);
    }
    
    /**
     * Create a single planet section element
     * @param {Object} planet - Planet data object
     * @param {number} index - Planet index
     * @returns {HTMLElement} - Planet section element
     */
    function createPlanetSection(planet, index) {
        const section = document.createElement('section');
        section.className = 'planet-section';
        section.id = `planet-${planet.id}`;
        section.setAttribute('data-planet', planet.id);
        section.setAttribute('data-index', planet.index);
        section.setAttribute('aria-labelledby', `planet-title-${planet.id}`);
        
        // Apply theme colors via CSS custom properties
        section.style.setProperty('--section-bg', planet.theme.bg);
        section.style.setProperty('--section-text-primary', planet.theme.textPrimary);
        section.style.setProperty('--section-text-secondary', planet.theme.textSecondary);
        section.setAttribute('data-theme', planet.id);
        
        section.innerHTML = `
            <div class="planet-layout">
                <div class="planet-image-container">
                    <img 
                        src="${planet.image.src}" 
                        alt="${planet.image.alt}" 
                        class="planet-img"
                        loading="${index === 0 ? 'eager' : 'lazy'}"
                        width="500"
                        height="500"
                    >
                    <div class="orbit-line" aria-hidden="true"></div>
                </div>
                <div class="planet-details">
                    <div class="planet-number" aria-hidden="true">${planet.index}_</div>
                    <p class="planet-label">EXPLORE</p>
                    <h2 id="planet-title-${planet.id}" class="planet-title">${planet.name}</h2>
                    <p class="planet-subtitle">${planet.subtitle}</p>
                    <div class="planet-stats" role="list" aria-label="${planet.name} statistics">
                        ${planet.stats.map(stat => `
                            <div class="stat-item" role="listitem">
                                <span class="stat-value">${stat.value}</span>
                                <span class="stat-unit">${stat.unit}</span>
                                <span class="stat-label">${stat.label}</span>
                            </div>
                        `).join('')}
                    </div>
                    <p class="planet-description">${planet.description}</p>
                </div>
            </div>
        `;
        
        return section;
    }
    
    /**
     * Render planet navigation menu
     */
    function renderNavigation() {
        const navList = document.getElementById('planet-nav-list');
        if (!navList) return;
        
        const fragment = document.createDocumentFragment();
        
        PLANETS_DATA.forEach(planet => {
            const li = document.createElement('li');
            li.className = 'planet-nav-item';
            
            const link = document.createElement('a');
            link.href = `#planet-${planet.id}`;
            link.className = 'planet-nav-link';
            link.setAttribute('data-planet', planet.id);
            
            link.innerHTML = `
                <span class="planet-nav-number">${planet.index}</span>
                <span class="planet-nav-name">${planet.name}</span>
            `;
            
            li.appendChild(link);
            fragment.appendChild(li);
        });
        
        navList.appendChild(fragment);
    }
    
})();
