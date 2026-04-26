/**
 * Mobile Navigation Toggle
 * Enables hamburger menu on mobile devices
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    var navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Create hamburger button if it doesn't exist
    var existingHamburger = navbar.querySelector('.hamburger');
    if (!existingHamburger) {
        var hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.setAttribute('aria-label', 'Toggle navigation menu');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = '<span></span><span></span><span></span>';

        var navLinks = navbar.querySelector('.nav-links');
        if (navLinks) {
            navbar.insertBefore(hamburger, navLinks);
        } else {
            navbar.appendChild(hamburger);
        }

        hamburger.addEventListener('click', function() {
            var isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', !isExpanded);
            hamburger.classList.toggle('active');
            if (navLinks) {
                navLinks.classList.toggle('active');
            }
        });

        // Close menu when clicking a link
        if (navLinks) {
            var links = navLinks.querySelectorAll('a');
            links.forEach(function(link) {
                link.addEventListener('click', function() {
                    hamburger.setAttribute('aria-expanded', 'false');
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
        }
    }
});

