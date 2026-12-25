// Version Management for Email Signature Builder
// On a version bump, also change every ?v= in index.html (cache busting)
const VERSION = "1.11.0";
const BUILD_DATE = "2026-12-26";

// Console info
if (typeof document !== "undefined") {
  console.log(`📧 Email Signature Builder v${VERSION} (${BUILD_DATE})`);
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { VERSION, BUILD_DATE };
}

// Global access
window.APP_VERSION = VERSION;
window.BUILD_DATE = BUILD_DATE;
