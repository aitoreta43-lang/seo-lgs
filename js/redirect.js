/**
 * redirect.js - Legit Store Landing Site
 * NO AUTO-REDIRECT. Users must click a CTA button to go to main store.
 * This script only tracks button clicks for analytics purposes.
 */

document.addEventListener('DOMContentLoaded', function() {
    // Remove countdown display (no auto-redirect)
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        const notice = countdownElement.closest('.redirect-notice');
        if (notice) {
            // Update message to remove countdown
            const paragraphs = notice.querySelectorAll('p');
            paragraphs.forEach(function(p) {
                if (p.textContent.includes('redirected') && p.textContent.includes('seconds')) {
                    p.innerHTML = 'Click the button below to visit our <strong>Main Store</strong> for the best shopping experience.';
                }
            });
            countdownElement.style.display = 'none';
        }
    }

    // Track CTA button clicks and redirect
    const ctaButtons = document.querySelectorAll('a[href="https://legitstore.org"]');
    ctaButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            // Optional: Add analytics tracking here before redirect
            // e.g., gtag('event', 'click', { 'event_category': 'CTA', 'event_label': 'Main Store' });
            console.log('CTA clicked: redirecting to main store');
            // Allow default navigation to proceed
        });
    });
});

