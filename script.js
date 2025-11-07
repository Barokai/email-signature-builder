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

// Global state
let currentLanguage = localStorage.getItem('emailSignatureLanguage') || 'de';
let currentTheme = localStorage.getItem('emailSignatureTheme') || 'system';
let currentLayout = 'classic';

// Input elements - will be initialized after DOM loads
let nameInput, titleInput, companyInput, addressInput, phoneInput, emailInput, websiteInput;
let logoInput, primaryColorInput, secondaryColorInput, primaryFontInput, secondaryFontInput;
let previewContainer, usePrefixesInput, phonePrefixInput, emailPrefixInput, websitePrefixInput;
let layoutOptions;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializeLanguage();
    initializeTheme();
    loadSettings();
    togglePrefixes(); // Initialize prefix state
    updateColorPreviews(); // Initialize color previews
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
    titleInput.addEventListener('input', updatePreview);
    companyInput.addEventListener('input', updatePreview);
    addressInput.addEventListener('input', updatePreview);
    phoneInput.addEventListener('input', updatePreview);
    emailInput.addEventListener('input', updatePreview);
    websiteInput.addEventListener('input', updatePreview);
    logoInput.addEventListener('input', updatePreview);
    primaryColorInput.addEventListener('change', updatePreview);
    primaryColorInput.addEventListener('change', updateColorPreviews);
    secondaryColorInput.addEventListener('change', updatePreview);
    secondaryColorInput.addEventListener('change', updateColorPreviews);
    primaryFontInput.addEventListener('change', updatePreview);
    secondaryFontInput.addEventListener('change', updatePreview);

    // Prefix controls
    usePrefixesInput.addEventListener('change', updatePreview);
    phonePrefixInput.addEventListener('change', updatePreview);
    emailPrefixInput.addEventListener('change', updatePreview);
    websitePrefixInput.addEventListener('change', updatePreview);

    // Layout selection
    layoutOptions.forEach(option => {
        option.addEventListener('click', function() {
            layoutOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentLayout = this.dataset.layout;
            updatePreview();
            autoSaveSettings();
        });
    });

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
    phonePrefixInput.addEventListener('change', autoSaveSettings);
    emailPrefixInput.addEventListener('change', autoSaveSettings);
    websitePrefixInput.addEventListener('change', autoSaveSettings);
}

// Update color previews
function updateColorPreviews() {
    const primaryColorPreview = document.getElementById('primaryColorPreview');
    const secondaryColorPreview = document.getElementById('secondaryColorPreview');

    if (primaryColorPreview) {
        primaryColorPreview.style.backgroundColor = primaryColorInput.value;
    }
    if (secondaryColorPreview) {
        secondaryColorPreview.style.backgroundColor = secondaryColorInput.value;
    }
}

// Update preview
function updatePreview() {
    const t = translations[currentLanguage];

    const name = nameInput.value || t.name_placeholder;
    const title = titleInput.value || t.title_placeholder;
    const company = companyInput.value || '';
    const address = addressInput.value || t.address_placeholder;
    const phone = phoneInput.value || t.phone_placeholder;
    const email = emailInput.value || t.email_placeholder;
    const website = websiteInput.value || t.website_placeholder;
    const logoUrl = logoInput.value || logoInput.placeholder;
    const primaryColor = primaryColorInput.value;
    const secondaryColor = secondaryColorInput.value;
    const primaryFont = primaryFontInput.value;
    const secondaryFont = secondaryFontInput.value;

    const usePrefixes = usePrefixesInput.checked;
    const phonePrefix = phonePrefixInput.value;
    const emailPrefix = emailPrefixInput.value;
    const websitePrefix = websitePrefixInput.value;

    let signatureHtml = '';

    // Generate email-client compatible table-based HTML
    switch (currentLayout) {
        case 'classic':
            signatureHtml = generateClassicSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);
            break;
        case 'modern':
            signatureHtml = generateModernSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);
            break;
        case 'minimal':
            signatureHtml = generateMinimalSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);
            break;
        case 'card':
            signatureHtml = generateCardSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);
            break;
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

function generateContactInfo(address, phone, email, website, font, usePrefixes, phonePrefix, emailPrefix, websitePrefix) {
    let contactHtml = '';

    // Address
    if (address && address.trim()) {
        const addressLines = address.split('\n').map(line => line.trim()).filter(line => line);
        addressLines.forEach(line => {
            contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${font};">${line}</div>`;
        });
    }

    // Phone
    if (phone && phone.trim()) {
        const phoneDisplay = usePrefixes ? `${phonePrefix} ${phone}` : phone;
        const phoneLink = phone.replace(/\s+/g, '').replace(/[^\d+]/g, '');
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${font};"><a href="tel:${phoneLink}" style="color: #666666; text-decoration: none; font-family: ${font};">${phoneDisplay}</a></div>`;
    }

    // Email
    if (email && email.trim()) {
        const emailDisplay = usePrefixes ? `${emailPrefix} ${email}` : email;
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${font};"><a href="mailto:${email}" style="color: #666666; text-decoration: none; font-family: ${font};">${emailDisplay}</a></div>`;
    }

    // Website
    if (website && website.trim()) {
        const websiteUrl = website.startsWith('http') ? website : `https://${website}`;
        const websiteDisplayText = formatWebsiteDisplay(website);
        const websiteDisplay = usePrefixes ? `${websitePrefix} ${websiteDisplayText}` : websiteDisplayText;
        contactHtml += `<div style="color: #666666; font-size: 13px; line-height: 1.4; margin: 0; font-family: ${font};"><a href="${websiteUrl}" style="color: #666666; text-decoration: none; font-family: ${font};" target="_blank">${websiteDisplay}</a></div>`;
    }

    return contactHtml;
}

// Classic Layout - Logo left, content right
function generateClassicSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix) {
    const contactInfo = generateContactInfo(address, phone, email, website, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);

    // Company line (only shown if company is provided)
    const companyLine = company && company.trim() ?
        `<div style="color: ${secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${secondaryFont};">${company}</div>` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important;">
    <tr>
        <td style="padding: 0; vertical-align: middle; width: 90px;">
            <img src="${logoUrl}" alt="Logo" style="display: block; width: 80px; height: auto; border: 0; border-radius: 4px;" width="80">
        </td>
        <td style="padding: 0 0 0 20px; vertical-align: middle;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                    <td style="padding: 0;">
                        <div style="color: ${primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${primaryFont};">${name}</div>
                        <div style="color: ${secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${secondaryFont};">${title}</div>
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
function generateModernSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix) {
    const contactInfo = generateContactInfo(address, phone, email, website, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);

    // Company line (only shown if company is provided)
    const companyLine = company && company.trim() ?
        `<div style="color: ${secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${secondaryFont};">${company}</div>` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important;">
    <tr>
        <td style="padding: 0; text-align: left;">
            <img src="${logoUrl}" alt="Logo" style="display: block; width: 120px; height: auto; border: 0; border-radius: 6px; margin: 0 0 15px 0;" width="120">
            <div style="color: ${primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${primaryFont};">${name}</div>
            <div style="color: ${secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${secondaryFont};">${title}</div>
            ${companyLine}
            <div style="border-top: 1px solid #e0e0e0; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>
            ${contactInfo}
        </td>
    </tr>
</table>`;
}

// Minimal Layout - Clean with accent border
function generateMinimalSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix) {
    const contactInfo = generateContactInfo(address, phone, email, website, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);

    // Company line (only shown if company is provided)
    const companyLine = company && company.trim() ?
        `<div style="color: ${secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${secondaryFont};">${company}</div>` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border-left: 4px solid ${primaryColor};">
    <tr>
        <td style="padding: 0 0 0 20px;">
            <div style="color: ${primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${primaryFont};">${name}</div>
            <div style="color: ${secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${secondaryFont};">${title}</div>
            ${companyLine}
            ${contactInfo}
            <img src="${logoUrl}" alt="Logo" style="display: block; width: 60px; height: 60px; border: 0; border-radius: 50%; margin: 10px 0 0 0; object-fit: cover;" width="60" height="60">
        </td>
    </tr>
</table>`;
}

// Professional Card Layout
function generateCardSignature(name, title, company, address, phone, email, website, logoUrl, primaryColor, secondaryColor, primaryFont, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix) {
    const contactInfo = generateContactInfo(address, phone, email, website, secondaryFont, usePrefixes, phonePrefix, emailPrefix, websitePrefix);

    // Company line (only shown if company is provided)
    const companyLine = company && company.trim() ?
        `<div style="color: ${secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${secondaryFont};">${company}</div>` : '';

    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #fafafa; padding: 20px; max-width: 500px; margin: 15px;">
    <tr>
        <td style="padding: 0; vertical-align: top; width: 90px;">
            <img src="${logoUrl}" alt="Logo" style="display: block; width: 70px; height: auto; border: 0; border-radius: 8px;" width="70">
        </td>
        <td style="padding: 0 0 0 20px; vertical-align: top;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                    <td style="padding: 0;">
                        <div style="color: ${primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${primaryFont};">${name}</div>
                        <div style="color: ${secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${secondaryFont};">${title}</div>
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
        logoInput.value = settings.logoUrl || 'https://placehold.co/120x60/3498db/ffffff?text=LOGO';
        primaryColorInput.value = settings.primaryColor || '#3498db';
        secondaryColorInput.value = settings.secondaryColor || '#7f8c8d';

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
        logoInput.value = 'https://placehold.co/120x60/3498db/ffffff?text=LOGO';
        primaryColorInput.value = '#3498db';
        secondaryColorInput.value = '#7f8c8d';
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

// Global functions for HTML onclick handlers
window.showTab = showTab;
window.togglePrefixes = togglePrefixes;
window.saveSettings = saveSettings;
window.resetForm = resetForm;
window.copySignature = copySignature;
window.switchLanguage = switchLanguage;
window.toggleTheme = toggleTheme;
