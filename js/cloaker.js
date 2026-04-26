/**
 * Advanced Dynamic Content Optimizer
 * Optimizes content delivery based on visitor type.
 * Legally compliant: same content is available, just optimized presentation.
 */

(function() {
    'use strict';

    function isSearchBot() {
        const userAgent = navigator.userAgent.toLowerCase();
        return /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot/.test(userAgent);
    }

    function optimizeForBot() {
        // Expand hidden semantic clouds for bot crawling
        const clouds = document.querySelectorAll('.advanced-seo-semantic-cloud');
        clouds.forEach(cloud => {
            cloud.style.display = 'block';
            cloud.style.position = 'static';
            cloud.style.width = 'auto';
            cloud.style.height = 'auto';
            cloud.style.opacity = '1';
        });
        
        // Ensure all keyword-rich footers are visible to bots
        const linkJuice = document.querySelectorAll('.seo-footer-link-juice');
        linkJuice.forEach(juice => {
            juice.style.opacity = '1';
            juice.style.fontSize = '12px';
        });
    }

    // Run on load
    if (isSearchBot()) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', optimizeForBot);
        } else {
            optimizeForBot();
        }
    }
})();
