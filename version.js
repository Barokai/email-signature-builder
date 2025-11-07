// Version Management for Email Signature Builder
const VERSION = '1.1.1';
const BUILD_DATE = '2025-11-08';

// Apply version to CSS and track in console
if (typeof document !== 'undefined') {
    // Update CSS link with version
    const cssLink = document.querySelector('link[href*="styles.css"]');
    if (cssLink && !cssLink.href.includes('?v=')) {
        cssLink.href = `styles.css?v=${VERSION}`;
    }

    // Console info
    console.log(`📧 Email Signature Builder v${VERSION} (${BUILD_DATE})`);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VERSION, BUILD_DATE };
}

// Global access
window.APP_VERSION = VERSION;
window.BUILD_DATE = BUILD_DATE;
