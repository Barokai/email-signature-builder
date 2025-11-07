// Email Signature Builder - Main Script

// Internationalization
const translations = {
    en: {
        title: "Email Signature Builder",
        subtitle: "Professional Email Signatures",
        personal_info: "Personal Information",
        name: "Name",
        name_placeholder: "John Doe",
        title_position: "Title/Position",
        title_placeholder: "Senior Developer",
        company: "Company",
        company_placeholder: "Your Company Name",
        company_help: "Optional company name, appears bold above address.",
        address: "Address",
        address_placeholder: "123 Main Street\n12345 City",
        address_help: "Company address, multi-line input possible.",
        phone: "Phone",
        phone_placeholder: "+1 123 456 789",
        email: "Email",
        email_placeholder: "john@example.com",
        website: "Website",
        website_placeholder: "https://www.example.com",
        prefixes_title: "Show prefixes in signature",
        prefixes_help: "When disabled, prefixes (Tel:, Email:, Web:) are hidden in signature, but input fields remain active.",
        logo_enabled_title: "Show logo in signature",
        logo_enabled_help: "When disabled, the logo is hidden from the signature output.",
        phone_prefix_label: "Phone Prefix",
        email_prefix_label: "Email Prefix",
        website_prefix_label: "Website Prefix",
        logo_settings: "Logo Settings",
        logo_url: "Logo URL",
        logo_help: "Absolute URL to logo image. Recommended size: 120x60px",
        color_scheme: "Color Scheme",
        primary_color: "Primary Color",
        secondary_color: "Secondary Color",
        fonts: "Fonts",
        primary_font: "Main Text (Name)",
        secondary_font: "Secondary Text (Title/Contact)",
        layout_choose: "Choose Layout",
        layout_classic: "🏛️ Classic",
        layout_classic_desc: "Logo left",
        layout_modern: "🎨 Modern",
        layout_modern_desc: "Logo top",
        layout_minimal: "✨ Minimal",
        layout_minimal_desc: "Clean look",
        layout_card: "📋 Professional",
        layout_card_desc: "Card style",
        layout_custom: "🛠️ Custom",
        layout_custom_desc: "Your template",
        custom_layout_title: "Custom Layout Editor",
        custom_template_label: "HTML Template",
        custom_template_placeholder: "Enter your custom HTML template here...",
        custom_template_help: "Use placeholders like {{name}}, {{title}}, {{company}}, {{logoUrl}}, {{contactInfo}}, {{primaryColor}}, etc.",
        template_examples_title: "Template Examples",
        example_simple: "Simple Template",
        example_corporate: "Corporate Template",
        example_creative: "Creative Template",
        placeholder_reference_title: "Available Placeholders",
        placeholder_name: "Person's name",
        placeholder_title: "Job title",
        placeholder_company: "Company name",
        placeholder_address: "Address (with <br> tags)",
        placeholder_phone: "Phone number",
        placeholder_email: "Email address",
        placeholder_website: "Website URL",
        placeholder_logo: "Logo URL",
        placeholder_primary_color: "Primary color",
        placeholder_secondary_color: "Secondary color",
        placeholder_primary_font: "Primary font",
        placeholder_secondary_font: "Secondary font",
        placeholder_contact_info: "Formatted contact information block",
        placeholder_company_line: "Conditional company line (only if company is filled)",
        save_settings: "💾 Save Settings",
        reset: "🔄 Reset",
        preview_title: "Live Preview & HTML Code",
        preview_subtitle: "How your email signature will look and the HTML code:",
        visual_preview: "📧 Visual Preview",
        html_code: "🔧 HTML Code",
        copy_signature: "📋 Copy Signature",
        copied: "✅ Copied!",
        saved: "✅ Saved!",
        reset_confirm: "Reset all inputs?",
        copy_error: "Copy failed. Please copy the HTML code manually from the right panel.",
        dark_mode: "🌙",
        light_mode: "☀️"
    },
    de: {
        title: "Email Signature Builder",
        subtitle: "Professional Email Signatures",
        personal_info: "Persönliche Informationen",
        name: "Name",
        name_placeholder: "Max Mustermann",
        title_position: "Titel/Position",
        title_placeholder: "Senior Developer",
        company: "Firma",
        company_placeholder: "Ihr Firmenname",
        company_help: "Optionaler Firmenname, erscheint fett über der Adresse.",
        address: "Adresse",
        address_placeholder: "Musterstraße 123\n1234 Wien",
        address_help: "Firmenadresse, mehrzeilige Eingabe möglich.",
        phone: "Telefon",
        phone_placeholder: "+43 123 456 789",
        email: "E-Mail",
        email_placeholder: "max@example.com",
        website: "Website",
        website_placeholder: "https://www.example.com",
        prefixes_title: "Präfixe in Signatur anzeigen",
        prefixes_help: "Wenn deaktiviert, werden die Präfixe (Tel:, E-Mail:, Web:) in der Signatur ausgeblendet, aber die Eingabefelder bleiben aktiv.",
        logo_enabled_title: "Logo in Signatur anzeigen",
        logo_enabled_help: "Wenn deaktiviert, wird das Logo in der Signatur ausgeblendet.",
        phone_prefix_label: "Telefon Präfix",
        email_prefix_label: "E-Mail Präfix",
        website_prefix_label: "Website Präfix",
        logo_settings: "Logo-Einstellungen",
        logo_url: "Logo URL",
        logo_help: "Absolute URL zum Logo-Bild. Empfohlene Größe: 120x60px",
        color_scheme: "Farbschema",
        primary_color: "Primärfarbe",
        secondary_color: "Sekundärfarbe",
        fonts: "Schriftarten",
        primary_font: "Haupttext (Name)",
        secondary_font: "Nebentext (Titel/Kontakt)",
        layout_choose: "Layout auswählen",
        layout_classic: "🏛️ Classic",
        layout_classic_desc: "Logo links",
        layout_modern: "🎨 Modern",
        layout_modern_desc: "Logo oben",
        layout_minimal: "✨ Minimal",
        layout_minimal_desc: "Sauberer Look",
        layout_card: "📋 Professional",
        layout_card_desc: "Card-Style",
        layout_custom: "🛠️ Benutzerdefiniert",
        layout_custom_desc: "Ihr Template",
        custom_layout_title: "Benutzerdefinierter Layout-Editor",
        custom_template_label: "HTML Template",
        custom_template_placeholder: "Geben Sie hier Ihr benutzerdefiniertes HTML-Template ein...",
        custom_template_help: "Verwenden Sie Platzhalter wie {{name}}, {{title}}, {{company}}, {{logoUrl}}, {{contactInfo}}, {{primaryColor}}, etc.",
        template_examples_title: "Template-Beispiele",
        example_simple: "Einfaches Template",
        example_corporate: "Corporate Template",
        example_creative: "Kreatives Template",
        placeholder_reference_title: "Verfügbare Platzhalter",
        placeholder_name: "Name der Person",
        placeholder_title: "Jobtitel",
        placeholder_company: "Firmenname",
        placeholder_address: "Adresse (mit <br> Tags)",
        placeholder_phone: "Telefonnummer",
        placeholder_email: "E-Mail-Adresse",
        placeholder_website: "Website URL",
        placeholder_logo: "Logo URL",
        placeholder_primary_color: "Primärfarbe",
        placeholder_secondary_color: "Sekundärfarbe",
        placeholder_primary_font: "Primärschrift",
        placeholder_secondary_font: "Sekundärschrift",
        placeholder_contact_info: "Formatierter Kontaktinformations-Block",
        placeholder_company_line: "Bedingte Firmen-Zeile (nur wenn Firma ausgefüllt)",
        save_settings: "💾 Einstellungen speichern",
        reset: "🔄 Zurücksetzen",
        preview_title: "Live Vorschau & HTML Code",
        preview_subtitle: "So wird Ihre E-Mail-Signatur aussehen und der HTML-Code dazu:",
        visual_preview: "📧 Visuelle Vorschau",
        html_code: "🔧 HTML Code",
        copy_signature: "📋 Signatur kopieren",
        copied: "✅ Kopiert!",
        saved: "✅ Gespeichert!",
        reset_confirm: "Alle Eingaben zurücksetzen?",
        copy_error: "Kopieren fehlgeschlagen. Bitte kopieren Sie den HTML-Code manuell aus dem rechten Fenster.",
        dark_mode: "🌙",
        light_mode: "☀️"
    }
};

// Configuration object structure for better maintainability
class SignatureConfig {
    constructor() {
        this.personal = {
            name: '',
            title: '',
            company: '',
            address: '',
            phone: '',
            email: '',
            website: ''
        };
        this.design = {
            logoUrl: '',
            logoEnabled: true,
            primaryColor: '#3498db',
            secondaryColor: '#7f8c8d',
            primaryFont: 'Arial, sans-serif',
            secondaryFont: 'Arial, sans-serif'
        };
        this.prefixes = {
            enabled: true,
            phone: 'Tel:',
            email: 'E-Mail:',
            website: 'Web:'
        };
        this.layout = 'classic';
        this.customLayout = {
            enabled: false,
            template: ''
        };
    }

    // Update from form inputs
    updateFromInputs() {
        const t = translations[currentLanguage];

        this.personal.name = nameInput.value || t.name_placeholder;
        this.personal.title = titleInput.value || t.title_placeholder;
        this.personal.company = companyInput.value || '';
        this.personal.address = addressInput.value || t.address_placeholder;
        this.personal.phone = phoneInput.value || t.phone_placeholder;
        this.personal.email = emailInput.value || t.email_placeholder;
        this.personal.website = websiteInput.value || t.website_placeholder;

        this.design.logoUrl = logoInput.value || logoInput.placeholder;
        this.design.logoEnabled = logoEnabledInput ? logoEnabledInput.checked : true;
        this.design.primaryColor = primaryColorInput.value;
        this.design.secondaryColor = secondaryColorInput.value;
        this.design.primaryFont = primaryFontInput.value;
        this.design.secondaryFont = secondaryFontInput.value;

        this.prefixes.enabled = usePrefixesInput.checked;
        this.prefixes.phone = phonePrefixInput.value;
        this.prefixes.email = emailPrefixInput.value;
        this.prefixes.website = websitePrefixInput.value;

        this.layout = currentLayout;
    }
}

// Global state
let currentLanguage = localStorage.getItem('emailSignatureLanguage') || 'de';
let currentTheme = localStorage.getItem('emailSignatureTheme') || 'system';
let currentLayout = 'classic';
let signatureConfig = new SignatureConfig();

// Input elements - will be initialized after DOM loads
let nameInput, titleInput, companyInput, addressInput, phoneInput, emailInput, websiteInput;
let logoInput, logoEnabledInput, primaryColorInput, secondaryColorInput, primaryFontInput, secondaryFontInput;
let previewContainer, usePrefixesInput, phonePrefixInput, emailPrefixInput, websitePrefixInput;
let layoutOptions, customTemplateInput, customLayoutSection;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    initializeElements();
    initializeLanguage();
    initializeTheme();
    loadSettings();

    // Initialize logo placeholder with current primary color
    updateLogoPlaceholder();

    // Set initial logo value if empty
    if (!logoInput.value) {
        logoInput.value = logoInput.placeholder;
    }

    // Ensure signatureConfig layout is synced with currentLayout
    signatureConfig.layout = currentLayout;

    // Force update signature config with current input values (including logoEnabled)
    signatureConfig.updateFromInputs();

    togglePrefixes(); // Initialize prefix state
    updatePreview();
    bindEvents();
});

// Initialize DOM elements
function initializeElements() {
    nameInput = document.getElementById('name');
    titleInput = document.getElementById('title');
    companyInput = document.getElementById('company');
    addressInput = document.getElementById('address');
    phoneInput = document.getElementById('phone');
    emailInput = document.getElementById('email');
    websiteInput = document.getElementById('website');
    logoInput = document.getElementById('logoUrl');
    logoEnabledInput = document.getElementById('logoEnabled');
    primaryColorInput = document.getElementById('primaryColor');
    secondaryColorInput = document.getElementById('secondaryColor');
    primaryFontInput = document.getElementById('primaryFont');
    secondaryFontInput = document.getElementById('secondaryFont');
    previewContainer = document.getElementById('signaturePreview');

    // Prefix controls
    usePrefixesInput = document.getElementById('usePrefixes');
    phonePrefixInput = document.getElementById('phonePrefix');
    emailPrefixInput = document.getElementById('emailPrefix');
    websitePrefixInput = document.getElementById('websitePrefix');

    // Layout options
    layoutOptions = document.querySelectorAll('.layout-option');
    customTemplateInput = document.getElementById('customTemplate');
    customLayoutSection = document.getElementById('customLayoutSection');
}

// Language functions
function initializeLanguage() {
    updateLanguage();
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('emailSignatureLanguage', lang);
    updateLanguage();
    updatePreview();
}

function updateLanguage() {
    const t = translations[currentLanguage];

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            if (element.tagName === 'INPUT' && element.type !== 'button') {
                element.placeholder = t[key];
            } else {
                element.textContent = t[key];
            }
        }
    });

    // Update language toggle buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
    });

    // Update document title
    document.title = `${t.title} - ${t.subtitle}`;
}

// Theme functions
function initializeTheme() {
    applyTheme();
}

function toggleTheme() {
    if (currentTheme === 'system') {
        currentTheme = 'dark';
    } else if (currentTheme === 'dark') {
        currentTheme = 'light';
    } else {
        currentTheme = 'system';
    }

    localStorage.setItem('emailSignatureTheme', currentTheme);
    applyTheme();
}

function applyTheme() {
    const body = document.body;
    const themeBtn = document.querySelector('.theme-btn');

    // Remove existing theme classes
    body.classList.remove('light-theme', 'dark-theme');

    if (currentTheme === 'light') {
        body.classList.add('light-theme');
        themeBtn.textContent = '☀️';
    } else if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        themeBtn.textContent = '🌙';
    } else {
        // System preference
        themeBtn.textContent = '💻';
    }
}

// Bind event listeners
function bindEvents() {
    // Input change events for live preview
    nameInput.addEventListener('input', updatePreview);
    nameInput.addEventListener('input', updateLogoPlaceholder);
    titleInput.addEventListener('input', updatePreview);
    companyInput.addEventListener('input', updatePreview);
    addressInput.addEventListener('input', updatePreview);
    phoneInput.addEventListener('input', updatePreview);
    emailInput.addEventListener('input', updatePreview);
    websiteInput.addEventListener('input', updatePreview);
    logoInput.addEventListener('input', updatePreview);
    primaryColorInput.addEventListener('change', updatePreview);
    primaryColorInput.addEventListener('change', updateLogoPlaceholder);
    secondaryColorInput.addEventListener('change', updatePreview);
    secondaryColorInput.addEventListener('change', updateLogoPlaceholder);
    primaryFontInput.addEventListener('change', updatePreview);
    secondaryFontInput.addEventListener('change', updatePreview);

    // Prefix controls
    usePrefixesInput.addEventListener('change', updatePreview);
    logoEnabledInput.addEventListener('change', updatePreview);
    phonePrefixInput.addEventListener('change', updatePreview);
    emailPrefixInput.addEventListener('change', updatePreview);
    websitePrefixInput.addEventListener('change', updatePreview);

    // Layout selection
    layoutOptions.forEach(option => {
        option.addEventListener('click', function () {
            layoutOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentLayout = this.dataset.layout;
            signatureConfig.layout = this.dataset.layout;
            toggleCustomLayoutSection();
            updatePreview();
            autoSaveSettings();
        });
    });

    // Custom template input
    if (customTemplateInput) {
        customTemplateInput.addEventListener('input', function () {
            signatureConfig.customLayout.template = this.value;
            updatePreview();
            autoSaveSettings();
        });
    }

    // Auto-save on input changes
    nameInput.addEventListener('input', autoSaveSettings);
    titleInput.addEventListener('input', autoSaveSettings);
    companyInput.addEventListener('input', autoSaveSettings);
    addressInput.addEventListener('input', autoSaveSettings);
    phoneInput.addEventListener('input', autoSaveSettings);
    emailInput.addEventListener('input', autoSaveSettings);
    websiteInput.addEventListener('input', autoSaveSettings);
    logoInput.addEventListener('input', autoSaveSettings);
    primaryColorInput.addEventListener('change', autoSaveSettings);
    secondaryColorInput.addEventListener('change', autoSaveSettings);
    primaryFontInput.addEventListener('change', autoSaveSettings);
    secondaryFontInput.addEventListener('change', autoSaveSettings);
    usePrefixesInput.addEventListener('change', autoSaveSettings);
    logoEnabledInput.addEventListener('change', autoSaveSettings);
    phonePrefixInput.addEventListener('change', autoSaveSettings);
    emailPrefixInput.addEventListener('change', autoSaveSettings);
    websitePrefixInput.addEventListener('change', autoSaveSettings);
}

// Update preview
function updatePreview() {
    // Update configuration from inputs
    signatureConfig.updateFromInputs();

    let signatureHtml = '';

    // Check if custom layout is enabled
    if (signatureConfig.customLayout.enabled && signatureConfig.customLayout.template) {
        signatureHtml = generateCustomSignature(signatureConfig);
    } else {
        // Generate email-client compatible table-based HTML
        switch (signatureConfig.layout) {
            case 'classic':
                signatureHtml = generateClassicSignature(signatureConfig);
                break;
            case 'modern':
                signatureHtml = generateModernSignature(signatureConfig);
                break;
            case 'minimal':
                signatureHtml = generateMinimalSignature(signatureConfig);
                break;
            case 'card':
                signatureHtml = generateCardSignature(signatureConfig);
                break;
        }
    }

    // Update preview
    previewContainer.innerHTML = signatureHtml;

    // Update code display
    const htmlCodeDisplay = document.getElementById('htmlCodeDisplay');
    htmlCodeDisplay.textContent = signatureHtml;
}

// Toggle prefix settings visibility
function togglePrefixes() {
    const usePrefixes = usePrefixesInput.checked;
    // Disable/enable the prefix selects instead of hiding them
    phonePrefixInput.disabled = !usePrefixes;
    emailPrefixInput.disabled = !usePrefixes;
    websitePrefixInput.disabled = !usePrefixes;
    updatePreview();
}

// Generate contact information HTML
// Helper function to format website URL for display (strip https://)
function formatWebsiteDisplay(website) {
    if (!website || !website.trim()) return website;
    return website.replace(/^https?:\/\//, '');
}

function generateContactInfo(config) {
    let contactHtml = '';
    const { personal, design, prefixes } = config;

    // Address
    if (personal.address && personal.address.trim()) {
        const addressLines = personal.address.split('\n').map(line => line.trim()).filter(line => line);
        addressLines.forEach(line => {
            contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${design.secondaryFont};">${line}</div>`;
        });
    }

    // Phone
    if (personal.phone && personal.phone.trim()) {
        const phoneDisplay = prefixes.enabled ? `${prefixes.phone} ${personal.phone}` : personal.phone;
        const phoneLink = personal.phone.replace(/\s+/g, '').replace(/[^\d+]/g, '');
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${design.secondaryFont};"><a href="tel:${phoneLink}" style="color: #666666; text-decoration: none; font-family: ${design.secondaryFont};">${phoneDisplay}</a></div>`;
    }

    // Email
    if (personal.email && personal.email.trim()) {
        const emailDisplay = prefixes.enabled ? `${prefixes.email} ${personal.email}` : personal.email;
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${design.secondaryFont};"><a href="mailto:${personal.email}" style="color: #666666; text-decoration: none; font-family: ${design.secondaryFont};">${emailDisplay}</a></div>`;
    }

    // Website
    if (personal.website && personal.website.trim()) {
        const websiteUrl = personal.website.startsWith('http') ? personal.website : `https://${personal.website}`;
        const websiteDisplayText = formatWebsiteDisplay(personal.website);
        const websiteDisplay = prefixes.enabled ? `${prefixes.website} ${websiteDisplayText}` : websiteDisplayText;
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${design.secondaryFont};"><a href="${websiteUrl}" style="color: #666666; text-decoration: none; font-family: ${design.secondaryFont};" target="_blank">${websiteDisplay}</a></div>`;
    }

    return contactHtml;
}

// Classic Layout - Logo left, content right
function generateClassicSignature(config) {
    const contactInfo = generateContactInfo(config);
    const { personal, design } = config;

    // Company line (only shown if company is provided)
    const companyLine = personal.company && personal.company.trim() ?
        `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>` : '';

    // Logo cell (only shown if logo is enabled)
    const logoCell = design.logoEnabled ?
        `<td style="padding: 0; vertical-align: middle; width: 90px;">
            <img src="${design.logoUrl}" alt="Logo" style="display: block; width: 80px; height: auto; border: 0; border-radius: 4px;" width="80">
        </td>` : '';

    const textPadding = design.logoEnabled ? 'padding: 0 0 0 20px;' : 'padding: 0;';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important;">
    <tr>
        ${logoCell}
        <td style="${textPadding} vertical-align: middle;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                    <td style="padding: 0;">
                        <div style="color: ${design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.primaryFont};">${personal.name}</div>
                        <div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${design.secondaryFont};">${personal.title}</div>
                        ${companyLine}
                        <div style="border-top: 1px solid #e0e0e0; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>
                        ${contactInfo}
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>`;
}

// Modern Layout - Logo top, content below
function generateModernSignature(config) {
    const contactInfo = generateContactInfo(config);
    const { personal, design } = config;

    // Company line (only shown if company is provided)
    const companyLine = personal.company && personal.company.trim() ?
        `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>` : '';

    // Logo section (only shown if logo is enabled)
    const logoSection = design.logoEnabled ?
        `<img src="${design.logoUrl}" alt="Logo" style="display: block; width: 120px; height: auto; border: 0; border-radius: 6px; margin: 0 0 15px 0;" width="120">` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important;">
    <tr>
        <td style="padding: 0; text-align: left;">
            ${logoSection}
            <div style="color: ${design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.primaryFont};">${personal.name}</div>
            <div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${design.secondaryFont};">${personal.title}</div>
            ${companyLine}
            <div style="border-top: 1px solid #e0e0e0; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>
            ${contactInfo}
        </td>
    </tr>
</table>`;
}

// Custom Layout - User-defined template
function generateCustomSignature(config) {
    const contactInfo = generateContactInfo(config);
    const { personal, design, customLayout } = config;

    // Replace placeholders in custom template
    let customHtml = customLayout.template;

    // Personal information placeholders
    customHtml = customHtml.replace(/{{name}}/g, personal.name);
    customHtml = customHtml.replace(/{{title}}/g, personal.title);
    customHtml = customHtml.replace(/{{company}}/g, personal.company);
    customHtml = customHtml.replace(/{{address}}/g, personal.address.replace(/\n/g, '<br>'));
    customHtml = customHtml.replace(/{{phone}}/g, personal.phone);
    customHtml = customHtml.replace(/{{email}}/g, personal.email);
    customHtml = customHtml.replace(/{{website}}/g, personal.website);

    // Design placeholders
    customHtml = customHtml.replace(/{{logoUrl}}/g, design.logoUrl);
    customHtml = customHtml.replace(/{{primaryColor}}/g, design.primaryColor);
    customHtml = customHtml.replace(/{{secondaryColor}}/g, design.secondaryColor);
    customHtml = customHtml.replace(/{{primaryFont}}/g, design.primaryFont);
    customHtml = customHtml.replace(/{{secondaryFont}}/g, design.secondaryFont);

    // Contact info block
    customHtml = customHtml.replace(/{{contactInfo}}/g, contactInfo);

    // Company line (conditional)
    const companyLine = personal.company && personal.company.trim() ?
        `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>` : '';
    customHtml = customHtml.replace(/{{companyLine}}/g, companyLine);

    return customHtml;
}

// Minimal Layout - Clean with accent border
function generateMinimalSignature(config) {
    const contactInfo = generateContactInfo(config);

    // Company line (only shown if company is provided)
    const companyLine = config.personal.company && config.personal.company.trim() ?
        `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.secondaryFont};">${config.personal.company}</div>` : '';

    // Logo section (only shown if logo is enabled)
    const logoSection = config.design.logoEnabled ?
        `<img src="${config.design.logoUrl}" alt="Logo" style="display: block; width: 60px; height: 60px; border: 0; border-radius: 50%; margin: 10px 0 0 0; object-fit: cover;" width="60" height="60">` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border-left: 4px solid ${config.design.primaryColor};">
    <tr>
        <td style="padding: 0 0 0 20px;">
            <div style="color: ${config.design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.primaryFont};">${config.personal.name}</div>
            <div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${config.design.secondaryFont};">${config.personal.title}</div>
            ${companyLine}
            ${contactInfo}
            ${logoSection}
        </td>
    </tr>
</table>`;
}

// Professional Card Layout
function generateCardSignature(config) {
    const contactInfo = generateContactInfo(config);

    // Company line (only shown if company is provided)
    const companyLine = config.personal.company && config.personal.company.trim() ?
        `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.secondaryFont};">${config.personal.company}</div>` : '';

    // Logo section (only shown if logo is enabled)
    const logoColumn = config.design.logoEnabled ?
        `<td style="padding: 0; vertical-align: top; width: 90px;">
            <img src="${config.design.logoUrl}" alt="Logo" style="display: block; width: 70px; height: auto; border: 0; border-radius: 8px;" width="70">
        </td>` : '';

    // Adjust content column padding based on logo visibility
    const contentPadding = config.design.logoEnabled ? '0 0 0 20px' : '0';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #fafafa; padding: 20px; max-width: 500px; margin: 15px;">
    <tr>
        ${logoColumn}
        <td style="padding: ${contentPadding}; vertical-align: top;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                    <td style="padding: 0;">
                        <div style="color: ${config.design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.primaryFont};">${config.personal.name}</div>
                        <div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${config.design.secondaryFont};">${config.personal.title}</div>
                        ${companyLine}
                        <div style="border-top: 1px solid #e0e0e0; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>
                        ${contactInfo}
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>`;
}

// Copy signature to clipboard
async function copySignature() {
    const t = translations[currentLanguage];
    const previewContainer = document.getElementById('previewContainer');
    const htmlCodeDisplay = document.getElementById('htmlCodeDisplay');

    try {
        // Get the clean HTML code from the code display
        const htmlToCopy = htmlCodeDisplay.textContent;

        // For modern browsers with Clipboard API
        if (navigator.clipboard && window.ClipboardItem) {
            const blob = new Blob([htmlToCopy], { type: 'text/html' });
            const textBlob = new Blob([htmlToCopy], { type: 'text/plain' });
            const clipboardItem = new ClipboardItem({
                'text/html': blob,
                'text/plain': textBlob
            });
            await navigator.clipboard.write([clipboardItem]);
        } else {
            // Fallback for older browsers
            await navigator.clipboard.writeText(htmlToCopy);
        }

        // Visual feedback
        previewContainer.classList.add('copying');
        const copyButton = document.querySelector('.preview-panel .btn-primary');
        const originalText = copyButton.textContent;
        copyButton.textContent = t.copied;

        setTimeout(() => {
            previewContainer.classList.remove('copying');
            copyButton.textContent = originalText;
        }, 1500);

    } catch (err) {
        console.error('Error copying signature:', err);

        // Fallback: Copy the HTML code text
        try {
            const htmlCodeDisplay = document.getElementById('htmlCodeDisplay');
            const range = document.createRange();
            range.selectNode(htmlCodeDisplay);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);

            document.execCommand('copy');
            selection.removeAllRanges();

            // Visual feedback
            previewContainer.classList.add('copying');
            const copyButton = document.querySelector('.preview-panel .btn-primary');
            const originalText = copyButton.textContent;
            copyButton.textContent = t.copied;

            setTimeout(() => {
                previewContainer.classList.remove('copying');
                copyButton.textContent = originalText;
            }, 1500);
        } catch (fallbackErr) {
            alert(t.copy_error);
        }
    }
}

// Save settings to localStorage
function saveSettings() {
    const t = translations[currentLanguage];
    const settings = {
        name: nameInput.value,
        title: titleInput.value,
        company: companyInput.value,
        address: addressInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        website: websiteInput.value,
        logoUrl: logoInput.value,
        primaryColor: primaryColorInput.value,
        secondaryColor: secondaryColorInput.value,
        primaryFont: primaryFontInput.value,
        secondaryFont: secondaryFontInput.value,
        layout: currentLayout,
        usePrefixes: usePrefixesInput.checked,
        logoEnabled: logoEnabledInput.checked,
        phonePrefix: phonePrefixInput.value,
        emailPrefix: emailPrefixInput.value,
        websitePrefix: websitePrefixInput.value,
        language: currentLanguage,
        theme: currentTheme
    };

    localStorage.setItem('emailSignatureSettings', JSON.stringify(settings));

    // Visual feedback
    const saveBtn = document.querySelector('.btn-success');
    const originalText = saveBtn.textContent;
    saveBtn.textContent = t.saved;

    setTimeout(() => {
        saveBtn.textContent = originalText;
    }, 1500);
}

// Auto-save settings (debounced)
let saveTimeout;
function autoSaveSettings() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        const settings = {
            name: nameInput.value,
            title: titleInput.value,
            address: addressInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
            website: websiteInput.value,
            logoUrl: logoInput.value,
            primaryColor: primaryColorInput.value,
            secondaryColor: secondaryColorInput.value,
            primaryFont: primaryFontInput.value,
            secondaryFont: secondaryFontInput.value,
            layout: currentLayout,
            usePrefixes: usePrefixesInput.checked,
            phonePrefix: phonePrefixInput.value,
            emailPrefix: emailPrefixInput.value,
            websitePrefix: websitePrefixInput.value,
            language: currentLanguage,
            theme: currentTheme
        };
        localStorage.setItem('emailSignatureSettings', JSON.stringify(settings));
    }, 1000);
}

// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem('emailSignatureSettings');
    if (!saved) return;

    try {
        const settings = JSON.parse(saved);

        nameInput.value = settings.name || '';
        titleInput.value = settings.title || '';
        companyInput.value = settings.company || '';
        addressInput.value = settings.address || '';
        phoneInput.value = settings.phone || '';
        emailInput.value = settings.email || '';
        websiteInput.value = settings.website || '';
        primaryColorInput.value = settings.primaryColor || '#3498db';
        secondaryColorInput.value = settings.secondaryColor || '#7f8c8d';

        // Set logo after primary color to ensure dynamic placeholder
        const defaultLogoUrl = generatePlaceholderLogoUrl(primaryColorInput.value, secondaryColorInput.value, nameInput.value);
        logoInput.value = settings.logoUrl || defaultLogoUrl;
        logoInput.placeholder = defaultLogoUrl;

        // Load font settings
        if (settings.primaryFont) {
            primaryFontInput.value = settings.primaryFont;
        }
        if (settings.secondaryFont) {
            secondaryFontInput.value = settings.secondaryFont;
        }

        // Load prefix settings
        if (settings.usePrefixes !== undefined) {
            usePrefixesInput.checked = settings.usePrefixes;
        }
        // Default logoEnabled to true if not set (for existing users)
        logoEnabledInput.checked = settings.logoEnabled !== undefined ? settings.logoEnabled : true;
        if (settings.phonePrefix) {
            phonePrefixInput.value = settings.phonePrefix;
        }
        if (settings.emailPrefix) {
            emailPrefixInput.value = settings.emailPrefix;
        }
        if (settings.websitePrefix) {
            websitePrefixInput.value = settings.websitePrefix;
        }

        if (settings.layout) {
            currentLayout = settings.layout;
            signatureConfig.layout = settings.layout;
            layoutOptions.forEach(option => {
                option.classList.toggle('active', option.dataset.layout === currentLayout);
            });
        }

        // Load language and theme
        if (settings.language) {
            currentLanguage = settings.language;
            localStorage.setItem('emailSignatureLanguage', currentLanguage);
        }

        if (settings.theme) {
            currentTheme = settings.theme;
            localStorage.setItem('emailSignatureTheme', currentTheme);
        }

    } catch (e) {
        console.error('Error loading settings:', e);
    }
}

// Reset form
function resetForm() {
    const t = translations[currentLanguage];
    if (confirm(t.reset_confirm)) {
        nameInput.value = '';
        titleInput.value = '';
        addressInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        websiteInput.value = '';
        primaryColorInput.value = '#3498db';
        secondaryColorInput.value = '#7f8c8d';

        // Set logo after primary color to ensure dynamic placeholder
        const defaultLogoUrl = generatePlaceholderLogoUrl(primaryColorInput.value, secondaryColorInput.value, nameInput.value);
        logoInput.value = defaultLogoUrl;
        logoInput.placeholder = defaultLogoUrl;
        primaryFontInput.value = 'Arial, sans-serif';
        secondaryFontInput.value = 'Arial, sans-serif';

        currentLayout = 'classic';
        layoutOptions.forEach(option => {
            option.classList.toggle('active', option.dataset.layout === currentLayout);
        });

        // Reset prefix settings
        usePrefixesInput.checked = true;
        phonePrefixInput.value = 'Tel:';
        emailPrefixInput.value = 'E-Mail:';
        websitePrefixInput.value = 'Web:';

        localStorage.removeItem('emailSignatureSettings');
        togglePrefixes();
        updatePreview();
    }
}

// Tab switching functionality
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab content
    const selectedContent = document.getElementById(tabName + '-tab');
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // Add active class to clicked tab
    const clickedTab = event ? event.target : document.querySelector(`[onclick="showTab('${tabName}')"]`);
    if (clickedTab) {
        clickedTab.classList.add('active');
    }
}

// Custom Layout Functions
function toggleCustomLayoutSection() {
    const isCustomLayout = currentLayout === 'custom';
    customLayoutSection.style.display = isCustomLayout ? 'block' : 'none';

    if (isCustomLayout) {
        signatureConfig.customLayout.enabled = true;
        if (customTemplateInput.value) {
            signatureConfig.customLayout.template = customTemplateInput.value;
        }
    } else {
        signatureConfig.customLayout.enabled = false;
    }
}

// Load template examples
function loadTemplateExample(type) {
    let template = '';

    switch (type) {
        case 'simple':
            template = `<div style="font-family: {{primaryFont}}; color: {{primaryColor}}; padding: 10px;">
    <h2 style="margin: 0; font-size: 18px;">{{name}}</h2>
    <p style="margin: 5px 0; color: {{secondaryColor}};">{{title}}</p>
    {{companyLine}}
    <div style="margin-top: 10px;">
        {{contactInfo}}
    </div>
</div>`;
            break;

        case 'corporate':
            template = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: {{secondaryFont}};">
    <tr>
        <td style="padding: 0; vertical-align: top; border-right: 3px solid {{primaryColor}}; padding-right: 15px;">
            <img src="{{logoUrl}}" alt="Logo" style="width: 80px; height: auto; display: block;">
        </td>
        <td style="padding: 0 0 0 15px; vertical-align: top;">
            <div style="color: {{primaryColor}}; font-size: 20px; font-weight: bold; margin-bottom: 5px;">{{name}}</div>
            <div style="color: {{secondaryColor}}; font-size: 14px; margin-bottom: 3px;">{{title}}</div>
            {{companyLine}}
            <div style="margin-top: 10px; border-top: 1px solid #ddd; padding-top: 8px;">
                {{contactInfo}}
            </div>
        </td>
    </tr>
</table>`;
            break;

        case 'creative':
            template = `<div style="background: linear-gradient(135deg, {{primaryColor}}22 0%, {{secondaryColor}}22 100%); padding: 20px; border-radius: 10px; font-family: {{primaryFont}};">
    <div style="display: flex; align-items: center; margin-bottom: 15px;">
        <img src="{{logoUrl}}" alt="Logo" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover; margin-right: 15px;">
        <div>
            <h3 style="margin: 0; color: {{primaryColor}}; font-size: 18px;">{{name}}</h3>
            <p style="margin: 2px 0; color: {{secondaryColor}}; font-size: 14px;">{{title}}</p>
            {{companyLine}}
        </div>
    </div>
    <div style="background: white; padding: 10px; border-radius: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        {{contactInfo}}
    </div>
</div>`;
            break;
    }

    customTemplateInput.value = template;
    signatureConfig.customLayout.template = template;
    updatePreview();
}

// Generate initials from name for logo placeholder
function generateInitials(name) {
    if (!name || !name.trim()) return 'LOGO';

    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        // Single word - just take first letter
        return parts[0].charAt(0).toUpperCase();
    }

    // Multiple parts - take first letter of first part and handle last part specially
    let initials = parts[0].charAt(0).toUpperCase();

    const lastName = parts[parts.length - 1];
    if (lastName.includes('-')) {
        // Last name contains hyphen - take first letter of each hyphenated part
        const hyphenatedParts = lastName.split('-');
        initials += hyphenatedParts.map(part => part.charAt(0).toUpperCase()).join('');
    } else {
        // Regular last name - just take first letter
        initials += lastName.charAt(0).toUpperCase();
    }

    return initials;
}

// Generate dynamic placeholder logo URL based on colors and name
function generatePlaceholderLogoUrl(primaryColor = '#3498db', secondaryColor = '#7f8c8d', name = '') {
    // Remove the # from colors if present
    const cleanPrimaryColor = primaryColor.replace('#', '');
    const cleanSecondaryColor = secondaryColor.replace('#', '');

    // Generate initials from name
    const logoText = generateInitials(name);

    return `https://placehold.co/120x60/${cleanPrimaryColor}/${cleanSecondaryColor}?text=${encodeURIComponent(logoText)}`;
}

// Update logo placeholder when colors or name changes
function updateLogoPlaceholder() {
    const currentPrimaryColor = primaryColorInput.value;
    const currentSecondaryColor = secondaryColorInput.value;
    const currentName = nameInput.value;
    const newPlaceholder = generatePlaceholderLogoUrl(currentPrimaryColor, currentSecondaryColor, currentName);
    logoInput.placeholder = newPlaceholder;

    // If the current value is a placeholder URL, update it too
    if (logoInput.value.includes('placehold.co') || logoInput.value === '') {
        logoInput.value = newPlaceholder;
        signatureConfig.design.logoUrl = newPlaceholder;
        updatePreview();
    }
}

// Global functions for HTML onclick handlers
window.showTab = showTab;
window.togglePrefixes = togglePrefixes;
window.saveSettings = saveSettings;
window.resetForm = resetForm;
window.copySignature = copySignature;
window.switchLanguage = switchLanguage;
window.toggleTheme = toggleTheme;
window.loadTemplateExample = loadTemplateExample;
