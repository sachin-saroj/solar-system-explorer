// Premium Interactions - Planet Detail Modal & Micro-interactions
// Fix #6: Planet detail interaction system
// Fix #7: Scroll-based story experience
// Fix #8: Micro-interactions everywhere

(function() {
    'use strict';
    
    let currentDetailPlanet = null;
    
    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    function init() {
        createDetailModal();
        setupPlanetClickHandlers();
        setupScrollBasedEffects();
        setupMicroInteractions();
        setupKeyboardShortcuts();
    }
    
    /**
     * Create planet detail modal structure
     * Fix #6: Full-screen overlay with detailed information
     */
    function createDetailModal() {
        const modal = document.createElement('div');
        modal.className = 'planet-detail-modal';
        modal.id = 'planet-detail-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-hidden', 'true');
        
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close planet details">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                <div class="modal-body">
                    <div class="modal-image-section">
                        <img src="" alt="" class="modal-planet-img" />
                        <div class="modal-planet-glow"></div>
                    </div>
                    <div class="modal-info-section">
                        <div class="modal-header">
                            <span class="modal-index"></span>
                            <h2 class="modal-title"></h2>
                            <p class="modal-subtitle"></p>
                        </div>
                        <div class="modal-description"></div>
                        <div class="modal-stats-grid"></div>
                        <div class="modal-advanced-stats"></div>
                        <div class="modal-comparison">
                            <h3>Comparison with Earth</h3>
                            <div class="comparison-bars"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close handlers
        const closeBtn = modal.querySelector('.modal-close');
        const backdrop = modal.querySelector('.modal-backdrop');
        
        closeBtn.addEventListener('click', closeDetailModal);
        backdrop.addEventListener('click', closeDetailModal);
        
        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
                closeDetailModal();
            }
        });
    }
    
    /**
     * Setup click handlers on planets
     * Fix #6: Click to open detailed view
     */
    function setupPlanetClickHandlers() {
        // Wait for planets to be rendered
        const checkPlanets = setInterval(() => {
            const planets = document.querySelectorAll('.planet-img');
            if (planets.length > 0) {
                clearInterval(checkPlanets);
                
                planets.forEach(img => {
                    img.style.cursor = 'pointer';
                    img.setAttribute('tabindex', '0');
                    img.setAttribute('role', 'button');
                    img.setAttribute('aria-label', 'Click to view detailed information');
                    
                    img.addEventListener('click', (e) => {
                        const section = e.target.closest('.planet-section');
                        const planetId = section.getAttribute('data-planet');
                        openDetailModal(planetId);
                    });
                    
                    // Keyboard support
                    img.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            const section = e.target.closest('.planet-section');
                            const planetId = section.getAttribute('data-planet');
                            openDetailModal(planetId);
                        }
                    });
                });
            }
        }, 100);
        
        setTimeout(() => clearInterval(checkPlanets), 5000);
    }
    
    /**
     * Open planet detail modal
     * Fix #6: Populate with rich information
     */
    function openDetailModal(planetId) {
        if (typeof PLANETS_DATA === 'undefined') return;
        
        const planet = PLANETS_DATA.find(p => p.id === planetId);
        if (!planet) return;
        
        currentDetailPlanet = planet;
        const modal = document.getElementById('planet-detail-modal');
        
        // Populate content
        modal.querySelector('.modal-planet-img').src = planet.image.src;
        modal.querySelector('.modal-planet-img').alt = planet.image.alt;
        modal.querySelector('.modal-index').textContent = planet.index;
        modal.querySelector('.modal-title').textContent = planet.name;
        modal.querySelector('.modal-subtitle').textContent = planet.subtitle;
        modal.querySelector('.modal-description').textContent = planet.description;
        
        // Stats grid
        const statsGrid = modal.querySelector('.modal-stats-grid');
        statsGrid.innerHTML = planet.stats.map(stat => `
            <div class="modal-stat-item">
                <div class="modal-stat-bar" style="--stat-width: ${Math.random() * 60 + 40}%"></div>
                <div class="modal-stat-value">${stat.value}</div>
                <div class="modal-stat-unit">${stat.unit}</div>
                <div class="modal-stat-label">${stat.label}</div>
            </div>
        `).join('');
        
        // Advanced stats
        if (planet.advancedStats) {
            const advStats = modal.querySelector('.modal-advanced-stats');
            advStats.innerHTML = `
                <h3>Advanced Information</h3>
                <dl class="advanced-stats-list">
                    <dt>Rotation Period</dt>
                    <dd>${planet.advancedStats.rotationPeriod}</dd>
                    <dt>Atmosphere</dt>
                    <dd>${planet.advancedStats.atmosphere}</dd>
                    <dt>Rotation Direction</dt>
                    <dd>${planet.advancedStats.rotationDirection}</dd>
                    <dt>Surface Area</dt>
                    <dd>${planet.advancedStats.surfaceArea}</dd>
                    <dt>Mass</dt>
                    <dd>${planet.advancedStats.mass}</dd>
                </dl>
            `;
        }
        
        // Comparison with Earth
        generateComparison(planet);
        
        // Show modal
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        
        // Focus trap
        setTimeout(() => {
            modal.querySelector('.modal-close').focus();
        }, 100);
        
        // Animate stats bars
        setTimeout(() => {
            modal.querySelectorAll('.modal-stat-bar').forEach(bar => {
                bar.style.width = bar.style.getPropertyValue('--stat-width');
            });
        }, 300);
    }
    
    /**
     * Close planet detail modal
     */
    function closeDetailModal() {
        const modal = document.getElementById('planet-detail-modal');
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
        currentDetailPlanet = null;
    }
    
    /**
     * Generate Earth comparison
     * Fix #6: Visual comparison bars
     */
    function generateComparison(planet) {
        const modal = document.getElementById('planet-detail-modal');
        const comparisonBars = modal.querySelector('.comparison-bars');
        
        // Find Earth data for comparison
        const earth = PLANETS_DATA.find(p => p.id === 'earth');
        if (!earth || planet.id === 'earth') {
            comparisonBars.innerHTML = '<p>This is Earth - our home planet!</p>';
            return;
        }
        
        // Extract diameter values
        const planetDiameter = parseFloat(planet.stats[0].value.replace(/,/g, ''));
        const earthDiameter = parseFloat(earth.stats[0].value.replace(/,/g, ''));
        const sizeRatio = (planetDiameter / earthDiameter * 100).toFixed(1);
        
        comparisonBars.innerHTML = `
            <div class="comparison-item">
                <div class="comparison-label">Size vs Earth</div>
                <div class="comparison-bar-container">
                    <div class="comparison-bar" style="width: ${Math.min(sizeRatio, 100)}%">
                        <span>${sizeRatio}%</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    /**
     * Scroll-based story experience
     * Fix #7: Rotate planet, animate stats, change background
     */
    function setupScrollBasedEffects() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
            console.warn('GSAP not loaded - scroll effects disabled');
            return;
        }
        
        const sections = document.querySelectorAll('.planet-section');
        
        sections.forEach(section => {
            const img = section.querySelector('.planet-img');
            const stats = section.querySelectorAll('.stat-item');
            const details = section.querySelector('.planet-details');
            
            // Planet rotation on scroll
            if (img) {
                gsap.to(img, {
                    rotation: 360,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 2
                    }
                });
            }
            
            // Stats animate into view
            if (stats.length > 0) {
                gsap.fromTo(stats,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.08,
                        duration: 0.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 60%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            }
            
            // Details fade in
            if (details) {
                gsap.fromTo(details,
                    { opacity: 0, x: 50 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 70%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            }
        });
    }
    
    /**
     * Micro-interactions everywhere
     * Fix #8: Subtle premium effects
     */
    function setupMicroInteractions() {
        // Section index reacts on scroll
        const sections = document.querySelectorAll('.planet-section');
        
        sections.forEach(section => {
            const number = section.querySelector('.planet-number');
            
            if (number) {
                // Parallax effect on number
                section.addEventListener('mousemove', (e) => {
                    const rect = section.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    
                    number.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
                });
                
                section.addEventListener('mouseleave', () => {
                    number.style.transform = 'translate(0, 0)';
                });
            }
        });
        
        // Stats glow on hover (already in CSS, add sound feedback if needed)
        const stats = document.querySelectorAll('.stat-item');
        stats.forEach(stat => {
            stat.addEventListener('mouseenter', () => {
                // Could add subtle sound effect here
            });
        });
    }
    
    /**
     * Keyboard shortcuts for power users
     * Fix #10: Accessibility
     */
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Don't interfere with typing
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            // Number keys 1-6 to jump to planets
            if (e.key >= '1' && e.key <= '6') {
                const index = parseInt(e.key) - 1;
                const sections = document.querySelectorAll('.planet-section');
                if (sections[index]) {
                    sections[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            
            // 'i' for info (open detail of current planet)
            if (e.key === 'i' || e.key === 'I') {
                const sections = Array.from(document.querySelectorAll('.planet-section'));
                const currentSection = sections.find(section => {
                    const rect = section.getBoundingClientRect();
                    return rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;
                });
                
                if (currentSection) {
                    const planetId = currentSection.getAttribute('data-planet');
                    openDetailModal(planetId);
                }
            }
        });
    }
    
})();
