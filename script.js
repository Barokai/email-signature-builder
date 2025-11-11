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
    address_help: "Company address, multi-line input possible. Single line option combines lines with commas.",
    address_single_line: "Show address in single line",
    phone: "Phone",
    phone_placeholder: "+1 123 456 789",
    email: "Email",
    email_placeholder: "john@example.com",
    website: "Website",
    website_placeholder: "https://www.example.com",
    prefixes_title: "Show prefixes in signature",
    prefixes_help:
      "When disabled, prefixes (Address:, Tel:, Email:, Web:) are hidden in signature, but input fields remain active.",
    logo_enabled_title: "Show logo in signature",
    logo_enabled_help: "When disabled, the logo is hidden from the signature output.",
    address_prefix_label: "Address Prefix",
    phone_prefix_label: "Phone Prefix",
    email_prefix_label: "Email Prefix",
    website_prefix_label: "Website Prefix",
    logo_settings: "Logo Settings",
    logo_url: "Logo URL",
    logo_help: "Absolute URL to logo image. Recommended size: 120x60px",
    color_scheme: "Color Scheme",
    primary_color: "Primary",
    secondary_color: "Secondary",
    text_color: "Text",
    disclaimer_section: "Disclaimer & Append Text",
    disclaimer_help: "Add optional text that appears at the end of your signature (disclaimers, legal notices, etc.).",
    add_disclaimer: "+ Add Disclaimer Text",
    disclaimer_text_label: "Disclaimer Text",
    disclaimer_format_label: "Format",
    disclaimer_color_label: "Color",
    remove_disclaimer: "Remove",
    format_normal: "Normal",
    format_bold: "Bold",
    format_italic: "Italic",
    color_primary: "Primary",
    color_secondary: "Secondary",
    color_text: "Text",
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
    custom_template_help:
      "Use placeholders like {{name}}, {{title}}, {{company}}, {{logoUrl}}, {{contactInfo}}, {{primaryColor}}, etc.",
    template_examples_title: "Template Examples",
    example_simple: "Simple Template",
    example_corporate: "Corporate Template",
    example_creative: "Creative Template",
    example_maximum: "Maximum Showcase",
    placeholder_reference_title: "Available Placeholders",
    placeholder_name: "Person's name",
    placeholder_title: "Job title",
    placeholder_company: "Company name",
    placeholder_address: "Address (respects single-line setting)",
    placeholder_phone: "Phone number",
    placeholder_email: "Email address",
    placeholder_website: "Website URL",
    placeholder_logo: "Logo URL",
    placeholder_primary_color: "Primary color",
    placeholder_secondary_color: "Secondary color",
    placeholder_text_color: "Text color",
    placeholder_primary_font: "Primary font",
    placeholder_secondary_font: "Secondary font",
    placeholder_contact_info: "Formatted contact information block",
    placeholder_disclaimers: "All disclaimer texts with formatting",
    placeholder_company_line: "Conditional company line (only if company is filled)",
    placeholder_address_prefix: "Address prefix",
    placeholder_phone_prefix: "Phone prefix",
    placeholder_email_prefix: "Email prefix",
    placeholder_website_prefix: "Website prefix",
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
    address_help: "Firmenadresse, mehrzeilige Eingabe möglich. Einzeilige Option verbindet Zeilen mit Kommas.",
    address_single_line: "Adresse einzeilig anzeigen",
    phone: "Telefon",
    phone_placeholder: "+43 123 456 789",
    email: "E-Mail",
    email_placeholder: "max@example.com",
    website: "Website",
    website_placeholder: "https://www.example.com",
    prefixes_title: "Präfixe in Signatur anzeigen",
    prefixes_help:
      "Wenn deaktiviert, werden die Präfixe (Adresse:, Tel:, E-Mail:, Web:) in der Signatur ausgeblendet, aber die Eingabefelder bleiben aktiv.",
    logo_enabled_title: "Logo in Signatur anzeigen",
    logo_enabled_help: "Wenn deaktiviert, wird das Logo in der Signatur ausgeblendet.",
    address_prefix_label: "Adresse Präfix",
    phone_prefix_label: "Telefon Präfix",
    email_prefix_label: "E-Mail Präfix",
    website_prefix_label: "Website Präfix",
    logo_settings: "Logo-Einstellungen",
    logo_url: "Logo URL",
    logo_help: "Absolute URL zum Logo-Bild. Empfohlene Größe: 120x60px",
    color_scheme: "Farbschema",
    primary_color: "Primär",
    secondary_color: "Sekundär",
    text_color: "Text",
    disclaimer_section: "Disclaimer-Texte",
    disclaimer_help:
      "Optional: Fügen Sie zusätzliche Texte am Ende der Signatur hinzu (z.B. Datenschutzhinweise, Impressum)",
    add_disclaimer: "Disclaimer-Text hinzufügen",
    disclaimer_text_label: "Disclaimer-Text",
    disclaimer_format_label: "Format",
    disclaimer_color_label: "Farbe",
    remove_disclaimer: "Disclaimer entfernen",
    format_normal: "Normal",
    format_bold: "Fett",
    format_italic: "Kursiv",
    color_primary: "Primärfarbe",
    color_secondary: "Sekundärfarbe",
    color_text: "Textfarbe",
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
    custom_template_help:
      "Verwenden Sie Platzhalter wie {{name}}, {{title}}, {{company}}, {{logoUrl}}, {{contactInfo}}, {{primaryColor}}, etc.",
    template_examples_title: "Template-Beispiele",
    example_simple: "Einfaches Template",
    example_corporate: "Corporate Template",
    example_creative: "Kreatives Template",
    example_maximum: "Maximum Showcase",
    placeholder_reference_title: "Verfügbare Platzhalter",
    placeholder_name: "Name der Person",
    placeholder_title: "Jobtitel",
    placeholder_company: "Firmenname",
    placeholder_address: "Adresse (berücksichtigt Einzeilig-Einstellung)",
    placeholder_phone: "Telefonnummer",
    placeholder_email: "E-Mail-Adresse",
    placeholder_website: "Website URL",
    placeholder_logo: "Logo URL",
    placeholder_primary_color: "Primärfarbe",
    placeholder_secondary_color: "Sekundärfarbe",
    placeholder_text_color: "Textfarbe",
    placeholder_primary_font: "Primärschrift",
    placeholder_secondary_font: "Sekundärschrift",
    placeholder_contact_info: "Formatierter Kontaktinformations-Block",
    placeholder_disclaimers: "Alle Disclaimer-Texte mit Formatierung",
    placeholder_company_line: "Bedingte Firmen-Zeile (nur wenn Firma ausgefüllt)",
    placeholder_address_prefix: "Adresse Präfix",
    placeholder_phone_prefix: "Telefon Präfix",
    placeholder_email_prefix: "E-Mail Präfix",
    placeholder_website_prefix: "Website Präfix",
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
      name: "",
      title: "",
      company: "",
      address: "",
      addressSingleLine: false,
      phone: "",
      email: "",
      website: ""
    };
    this.design = {
      logoUrl: "",
      logoEnabled: true,
      primaryColor: "#3498db",
      secondaryColor: "#7f8c8d",
      textColor: "#666666",
      primaryFont: "Arial, sans-serif",
      secondaryFont: "Arial, sans-serif"
    };
    this.prefixes = {
      enabled: true,
      address: "📍",
      phone: "Tel:",
      email: "E-Mail:",
      website: "Web:"
    };
    this.disclaimers = [];
    this.layout = "classic";
    this.customLayout = {
      enabled: false,
      template: ""
    };
  }

  // Update from form inputs
  updateFromInputs() {
    const t = translations[currentLanguage];

    this.personal.name = nameInput.value || t.name_placeholder;
    this.personal.title = titleInput.value || t.title_placeholder;
    this.personal.company = companyInput.value || "";
    this.personal.address = addressInput.value || t.address_placeholder;
    this.personal.addressSingleLine = addressSingleLineInput ? addressSingleLineInput.checked : false;
    this.personal.phone = phoneInput.value || t.phone_placeholder;
    this.personal.email = emailInput.value || t.email_placeholder;
    this.personal.website = websiteInput.value || t.website_placeholder;

    this.design.logoUrl = logoInput.value || logoInput.placeholder;
    this.design.logoEnabled = logoEnabledInput ? logoEnabledInput.checked : true;
    this.design.primaryColor = primaryColorInput.value;
    this.design.secondaryColor = secondaryColorInput.value;
    this.design.textColor = textColorInput.value;
    this.design.primaryFont = primaryFontInput.value;
    this.design.secondaryFont = secondaryFontInput.value;

    this.prefixes.enabled = usePrefixesInput.checked;
    this.prefixes.address = addressPrefixInput.value;
    this.prefixes.phone = phonePrefixInput.value;
    this.prefixes.email = emailPrefixInput.value;
    this.prefixes.website = websitePrefixInput.value;

    // Update disclaimers from form
    this.disclaimers = [];
    document.querySelectorAll(".disclaimer-item").forEach((item, index) => {
      const text = item.querySelector(".disclaimer-text").value;
      const format = item.querySelector(".disclaimer-format").value;
      const color = item.querySelector(".disclaimer-color").value;
      if (text.trim()) {
        this.disclaimers.push({ text: text.trim(), format, color });
      }
    });

    this.layout = currentLayout;
  }
}

// Global state
let currentLanguage = localStorage.getItem("emailSignatureLanguage") || "de";
let currentTheme = localStorage.getItem("emailSignatureTheme") || "system";
let currentLayout = "classic";
let signatureConfig = new SignatureConfig();

// Input elements - will be initialized after DOM loads
let nameInput, titleInput, companyInput, addressInput, addressSingleLineInput, phoneInput, emailInput, websiteInput;
let logoInput,
  logoEnabledInput,
  primaryColorInput,
  secondaryColorInput,
  textColorInput,
  primaryFontInput,
  secondaryFontInput;
let previewContainer, usePrefixesInput, addressPrefixInput, phonePrefixInput, emailPrefixInput, websitePrefixInput;
let layoutOptions, customTemplateInput, customLayoutSection;
let disclaimersContainer, addDisclaimerBtn;

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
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
  updateColorIndicators(); // Initialize color indicators
  bindEvents();
});

// Initialize DOM elements
function initializeElements() {
  nameInput = document.getElementById("name");
  titleInput = document.getElementById("title");
  companyInput = document.getElementById("company");
  addressInput = document.getElementById("address");
  addressSingleLineInput = document.getElementById("addressSingleLine");
  phoneInput = document.getElementById("phone");
  emailInput = document.getElementById("email");
  websiteInput = document.getElementById("website");
  logoInput = document.getElementById("logoUrl");
  logoEnabledInput = document.getElementById("logoEnabled");
  primaryColorInput = document.getElementById("primaryColor");
  secondaryColorInput = document.getElementById("secondaryColor");
  textColorInput = document.getElementById("textColor");
  primaryFontInput = document.getElementById("primaryFont");
  secondaryFontInput = document.getElementById("secondaryFont");
  previewContainer = document.getElementById("signaturePreview");

  // Prefix controls
  usePrefixesInput = document.getElementById("usePrefixes");
  addressPrefixInput = document.getElementById("addressPrefix");
  phonePrefixInput = document.getElementById("phonePrefix");
  emailPrefixInput = document.getElementById("emailPrefix");
  websitePrefixInput = document.getElementById("websitePrefix");

  // Disclaimer controls
  disclaimersContainer = document.getElementById("disclaimersContainer");
  addDisclaimerBtn = document.getElementById("addDisclaimerBtn");

  // Debug: Check if elements exist
  if (!disclaimersContainer) {
    console.error('Element with id "disclaimersContainer" not found');
  }
  if (!addDisclaimerBtn) {
    console.error('Element with id "addDisclaimerBtn" not found');
  }

  // Layout options
  layoutOptions = document.querySelectorAll(".layout-option");
  customTemplateInput = document.getElementById("customTemplate");
  customLayoutSection = document.getElementById("customLayoutSection");
}

// Language functions
function initializeLanguage() {
  updateLanguage();
}

function switchLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("emailSignatureLanguage", lang);
  updateLanguage();
  updatePreview();
}

function updateLanguage() {
  const t = translations[currentLanguage];

  // Update all translatable elements
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (t[key]) {
      if (element.tagName === "INPUT" && element.type !== "button") {
        element.placeholder = t[key];
      } else {
        element.textContent = t[key];
      }
    }
  });

  // Update language toggle buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLanguage);
  });

  // Update document title
  document.title = `${t.title} - ${t.subtitle}`;

  // Update layout indicator with new language
  updateLayoutIndicator();
}

// Theme functions
function initializeTheme() {
  applyTheme();
}

function toggleTheme() {
  if (currentTheme === "system") {
    currentTheme = "dark";
  } else if (currentTheme === "dark") {
    currentTheme = "light";
  } else {
    currentTheme = "system";
  }

  localStorage.setItem("emailSignatureTheme", currentTheme);
  applyTheme();
}

function applyTheme() {
  const body = document.body;
  const themeBtn = document.querySelector(".theme-btn");

  // Remove existing theme classes
  body.classList.remove("light-theme", "dark-theme");

  if (currentTheme === "light") {
    body.classList.add("light-theme");
    themeBtn.textContent = "☀️";
  } else if (currentTheme === "dark") {
    body.classList.add("dark-theme");
    themeBtn.textContent = "🌙";
  } else {
    // System preference
    themeBtn.textContent = "💻";
  }
}

// Bind event listeners
function bindEvents() {
  // Input change events for live preview
  nameInput.addEventListener("input", updatePreview);
  nameInput.addEventListener("input", updateLogoPlaceholder);
  titleInput.addEventListener("input", updatePreview);
  companyInput.addEventListener("input", updatePreview);
  addressInput.addEventListener("input", updatePreview);
  addressSingleLineInput.addEventListener("change", updatePreview);
  phoneInput.addEventListener("input", updatePreview);
  emailInput.addEventListener("input", updatePreview);
  websiteInput.addEventListener("input", updatePreview);
  logoInput.addEventListener("input", updatePreview);
  primaryColorInput.addEventListener("change", updatePreview);
  primaryColorInput.addEventListener("change", updateLogoPlaceholder);
  primaryColorInput.addEventListener("change", updateColorIndicators);
  secondaryColorInput.addEventListener("change", updatePreview);
  secondaryColorInput.addEventListener("change", updateLogoPlaceholder);
  secondaryColorInput.addEventListener("change", updateColorIndicators);
  textColorInput.addEventListener("change", updatePreview);
  textColorInput.addEventListener("change", updateColorIndicators);
  primaryFontInput.addEventListener("change", updatePreview);
  secondaryFontInput.addEventListener("change", updatePreview);

  // Prefix controls
  usePrefixesInput.addEventListener("change", updatePreview);
  usePrefixesInput.addEventListener("change", togglePrefixes);
  logoEnabledInput.addEventListener("change", updatePreview);
  addressPrefixInput.addEventListener("change", updatePreview);
  phonePrefixInput.addEventListener("change", updatePreview);
  emailPrefixInput.addEventListener("change", updatePreview);
  websitePrefixInput.addEventListener("change", updatePreview);

  // Layout selection
  layoutOptions.forEach(option => {
    option.addEventListener("click", function () {
      layoutOptions.forEach(opt => opt.classList.remove("active"));
      this.classList.add("active");
      currentLayout = this.dataset.layout;
      signatureConfig.layout = this.dataset.layout;
      toggleCustomLayoutSection();
      updateLayoutIndicator();
      updatePreview();
      autoSaveSettings();
    });
  });

  // Custom template input
  if (customTemplateInput) {
    customTemplateInput.addEventListener("input", function () {
      signatureConfig.customLayout.template = this.value;
      updatePreview();
      autoSaveSettings();
    });
  }

  // Auto-save on input changes
  nameInput.addEventListener("input", autoSaveSettings);
  titleInput.addEventListener("input", autoSaveSettings);
  companyInput.addEventListener("input", autoSaveSettings);
  addressInput.addEventListener("input", autoSaveSettings);
  addressSingleLineInput.addEventListener("change", autoSaveSettings);
  phoneInput.addEventListener("input", autoSaveSettings);
  emailInput.addEventListener("input", autoSaveSettings);
  websiteInput.addEventListener("input", autoSaveSettings);
  logoInput.addEventListener("input", autoSaveSettings);
  primaryColorInput.addEventListener("change", autoSaveSettings);
  secondaryColorInput.addEventListener("change", autoSaveSettings);
  textColorInput.addEventListener("change", autoSaveSettings);
  primaryFontInput.addEventListener("change", autoSaveSettings);
  secondaryFontInput.addEventListener("change", autoSaveSettings);
  usePrefixesInput.addEventListener("change", autoSaveSettings);
  logoEnabledInput.addEventListener("change", autoSaveSettings);
  addressPrefixInput.addEventListener("change", autoSaveSettings);
  phonePrefixInput.addEventListener("change", autoSaveSettings);
  emailPrefixInput.addEventListener("change", autoSaveSettings);
  websitePrefixInput.addEventListener("change", autoSaveSettings);

  // Disclaimer controls
  if (addDisclaimerBtn) {
    addDisclaimerBtn.addEventListener("click", addDisclaimerField);
  }
}

// Update preview
// Format HTML with proper indentation (2 spaces)
function formatHtml(html) {
  // Remove existing whitespace and newlines
  let cleaned = html.replace(/>\s+</g, "><").trim();

  let formatted = "";
  let indent = 0;
  const indentSize = 2;
  let i = 0;

  while (i < cleaned.length) {
    if (cleaned[i] === "<") {
      // Find the end of the tag
      let tagEnd = cleaned.indexOf(">", i);
      if (tagEnd === -1) break;

      let tag = cleaned.substring(i, tagEnd + 1);
      let isClosingTag = tag.startsWith("</");
      let isSelfClosing = tag.endsWith("/>") || tag.includes("<br") || tag.includes("<img");

      // Decrease indent for closing tags
      if (isClosingTag) {
        indent = Math.max(0, indent - indentSize);
      }

      // Add newline and indentation (except for first element)
      if (formatted.length > 0) {
        formatted += "\n" + " ".repeat(indent);
      } else {
        formatted += " ".repeat(indent);
      }

      formatted += tag;

      // Increase indent for opening tags (but not self-closing)
      if (!isClosingTag && !isSelfClosing) {
        indent += indentSize;
      }

      i = tagEnd + 1;
    } else {
      // Find text content until next tag
      let nextTag = cleaned.indexOf("<", i);
      if (nextTag === -1) nextTag = cleaned.length;

      let textContent = cleaned.substring(i, nextTag).trim();
      if (textContent) {
        formatted += textContent;
      }

      i = nextTag;
    }
  }

  return formatted;
}

// Update layout indicator in visual preview title
function updateLayoutIndicator() {
  const layoutIndicator = document.getElementById("layoutIndicator");
  if (!layoutIndicator) return;

  const t = translations[currentLanguage];
  let layoutName = "";

  switch (currentLayout) {
    case "classic":
      layoutName = t.layout_classic?.replace("🏛️ ", "") || "Classic";
      break;
    case "modern":
      layoutName = t.layout_modern?.replace("🎨 ", "") || "Modern";
      break;
    case "minimal":
      layoutName = t.layout_minimal?.replace("✨ ", "") || "Minimal";
      break;
    case "card":
      layoutName = t.layout_card?.replace("📋 ", "") || "Professional";
      break;
    case "custom":
      layoutName = t.layout_custom?.replace("🛠️ ", "") || "Custom";
      break;
    default:
      layoutName = currentLayout;
  }

  layoutIndicator.textContent = `(${layoutName})`;
}

function updatePreview() {
  // Update configuration from inputs
  signatureConfig.updateFromInputs();

  let signatureHtml = "";

  // Check if custom layout is enabled
  if (signatureConfig.customLayout.enabled && signatureConfig.customLayout.template) {
    signatureHtml = generateCustomSignature(signatureConfig);
  } else {
    // Generate email-client compatible table-based HTML
    switch (signatureConfig.layout) {
      case "classic":
        signatureHtml = generateClassicSignature(signatureConfig);
        break;
      case "modern":
        signatureHtml = generateModernSignature(signatureConfig);
        break;
      case "minimal":
        signatureHtml = generateMinimalSignature(signatureConfig);
        break;
      case "card":
        signatureHtml = generateCardSignature(signatureConfig);
        break;
    }
  }

  // Update preview
  previewContainer.innerHTML = signatureHtml;

  // Update code display with formatted HTML
  const htmlCodeDisplay = document.getElementById("htmlCodeDisplay");
  const formattedHtml = formatHtml(signatureHtml);
  htmlCodeDisplay.textContent = formattedHtml;

  // Update layout indicator
  updateLayoutIndicator();
}

// Toggle prefix settings visibility
function togglePrefixes() {
  const usePrefixes = usePrefixesInput.checked;
  // Disable/enable the prefix selects instead of hiding them
  addressPrefixInput.disabled = !usePrefixes;
  phonePrefixInput.disabled = !usePrefixes;
  emailPrefixInput.disabled = !usePrefixes;
  websitePrefixInput.disabled = !usePrefixes;
  updatePreview();
}

// Disclaimer management
function addDisclaimerField() {
  addDisclaimerFieldWithData();
}

function removeDisclaimerField(button) {
  button.closest(".disclaimer-item").remove();
  updatePreview();
  autoSaveSettings();
}

// Update color indicators with actual color values
function updateColorIndicators() {
  const primaryColor = primaryColorInput.value;
  const secondaryColor = secondaryColorInput.value;
  const textColor = textColorInput.value;

  // Update CSS custom properties for all disclaimer forms
  document.querySelectorAll(".disclaimer-form").forEach(form => {
    form.style.setProperty("--primary-color", primaryColor);
    form.style.setProperty("--secondary-color", secondaryColor);
    form.style.setProperty("--text-color", textColor);
  });
}

function addDisclaimerFieldWithData(text = "", format = "normal", color = "text") {
  const t = translations[currentLanguage];
  const disclaimerIndex = document.querySelectorAll(".disclaimer-item").length;

  const disclaimerItem = document.createElement("div");
  disclaimerItem.className = "disclaimer-item";
  disclaimerItem.innerHTML = `
        <div class="disclaimer-form">
            <div class="form-group">
                <label for="disclaimerText${disclaimerIndex}">${t.disclaimer_text_label}:</label>
                <input type="text" class="disclaimer-text" id="disclaimerText${disclaimerIndex}" placeholder="${
    t.disclaimer_text_label
  }" value="${text}">
            </div>
            <div class="form-group">
                <label for="disclaimerFormat${disclaimerIndex}">${t.disclaimer_format_label}:</label>
                <select class="disclaimer-format" id="disclaimerFormat${disclaimerIndex}">
                    <option value="normal" ${format === "normal" ? "selected" : ""}>${t.format_normal}</option>
                    <option value="bold" ${format === "bold" ? "selected" : ""}>${t.format_bold}</option>
                    <option value="italic" ${format === "italic" ? "selected" : ""}>${t.format_italic}</option>
                </select>
            </div>
            <div class="form-group disclaimer-color-group">
                <label for="disclaimerColor${disclaimerIndex}">${t.disclaimer_color_label}:</label>
                <select class="disclaimer-color" id="disclaimerColor${disclaimerIndex}">
                    <option value="primary" ${color === "primary" ? "selected" : ""}>${t.color_primary}</option>
                    <option value="secondary" ${color === "secondary" ? "selected" : ""}>${t.color_secondary}</option>
                    <option value="text" ${color === "text" ? "selected" : ""}>${t.color_text}</option>
                </select>
                <div class="color-indicator-group">
                    <div class="color-indicator primary-indicator" data-color="primary" title="${
                      t.color_primary
                    }"></div>
                    <div class="color-indicator secondary-indicator" data-color="secondary" title="${
                      t.color_secondary
                    }"></div>
                    <div class="color-indicator text-indicator" data-color="text" title="${t.color_text}"></div>
                </div>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-danger btn-small remove-disclaimer-btn" onclick="removeDisclaimerField(this)">${
                  t.remove_disclaimer
                }</button>
            </div>
        </div>
    `;

  if (!disclaimersContainer) {
    console.error("disclaimersContainer element not found - cannot add disclaimer field");
    return;
  }

  disclaimersContainer.appendChild(disclaimerItem);

  // Add event listeners for the new disclaimer fields
  const textInput = disclaimerItem.querySelector(".disclaimer-text");
  const formatSelect = disclaimerItem.querySelector(".disclaimer-format");
  const colorSelect = disclaimerItem.querySelector(".disclaimer-color");

  textInput.addEventListener("input", updatePreview);
  textInput.addEventListener("input", autoSaveSettings);
  formatSelect.addEventListener("change", updatePreview);
  formatSelect.addEventListener("change", autoSaveSettings);
  colorSelect.addEventListener("change", updatePreview);
  colorSelect.addEventListener("change", autoSaveSettings);

  // Update color indicators for the new disclaimer
  updateColorIndicators();

  if (text) {
    updatePreview();
    autoSaveSettings();
  }
}

function generateDisclaimersHtml(config) {
  if (!config.disclaimers || config.disclaimers.length === 0) {
    return "";
  }

  let disclaimersHtml = "";
  config.disclaimers.forEach((disclaimer, index) => {
    if (disclaimer.text.trim()) {
      let color = config.design.primaryColor;
      switch (disclaimer.color) {
        case "secondary":
          color = config.design.secondaryColor;
          break;
        case "text":
          color = config.design.textColor;
          break;
        default:
          color = config.design.primaryColor;
      }

      // Only add margin-top to first disclaimer, not subsequent ones
      let style = `color: ${color}; font-size: 11px;`;
      if (index === 0) {
        style += " margin-top: 8px;";
      }

      if (disclaimer.format === "bold") {
        style += " font-weight: bold;";
      } else if (disclaimer.format === "italic") {
        style += " font-style: italic;";
      }

      disclaimersHtml += `<div style="${style}">${disclaimer.text}</div>`;
    }
  });

  return disclaimersHtml;
}

// Generate contact information HTML
// Helper function to format website URL for display (strip https://)
function formatWebsiteDisplay(website) {
  if (!website || !website.trim()) return website;
  return website.replace(/^https?:\/\//, "");
}

function generateContactInfo(config) {
  let contactHtml = "";
  const { personal, design, prefixes } = config;

  // Create table for aligned contact info (address, phone, email, website)
  const contactItems = [];

  // Address
  if (personal.address && personal.address.trim()) {
    const addressPrefix = prefixes.enabled ? prefixes.address : "";
    let addressContent;

    if (personal.addressSingleLine) {
      // Single line: join with commas
      const addressLines = personal.address
        .split("\n")
        .map(line => line.trim())
        .filter(line => line);
      addressContent = addressLines.join(", ");
    } else {
      // Multi-line: join with <br> tags
      const addressLines = personal.address
        .split("\n")
        .map(line => line.trim())
        .filter(line => line);
      addressContent = addressLines.join("<br>");
    }

    contactItems.push({
      prefix: addressPrefix,
      content: addressContent
    });
  }

  // Phone
  if (personal.phone && personal.phone.trim()) {
    const phonePrefix = prefixes.enabled ? prefixes.phone : "";
    const phoneLink = personal.phone.replace(/\s+/g, "").replace(/[^\d+]/g, "");
    contactItems.push({
      prefix: phonePrefix,
      content: `<a href="tel:${phoneLink}" style="color: ${design.textColor}; text-decoration: none; font-family: ${design.secondaryFont};">${personal.phone}</a>`
    });
  }

  // Email
  if (personal.email && personal.email.trim()) {
    const emailPrefix = prefixes.enabled ? prefixes.email : "";
    contactItems.push({
      prefix: emailPrefix,
      content: `<a href="mailto:${personal.email}" style="color: ${design.textColor}; text-decoration: none; font-family: ${design.secondaryFont};">${personal.email}</a>`
    });
  }

  // Website
  if (personal.website && personal.website.trim()) {
    const websiteUrl = personal.website.startsWith("http") ? personal.website : `https://${personal.website}`;
    const websiteDisplayText = formatWebsiteDisplay(personal.website);
    const websitePrefix = prefixes.enabled ? prefixes.website : "";
    contactItems.push({
      prefix: websitePrefix,
      content: `<a href="${websiteUrl}" style="color: ${design.textColor}; text-decoration: none; font-family: ${design.secondaryFont};" target="_blank">${websiteDisplayText}</a>`
    });
  }

  // Generate aligned contact table if we have contact items
  if (contactItems.length > 0) {
    // Calculate dynamic width based on longest prefix
    let maxPrefixLength = 0;
    if (prefixes.enabled) {
      contactItems.forEach(item => {
        if (item.prefix) {
          // Estimate content width only: emojis ~16px, regular chars ~7px
          const emojiCount = (item.prefix.match(/[\u{1F300}-\u{1F9FF}]/gu) || []).length;
          const regularChars = item.prefix.length - emojiCount;
          const estimatedWidth = emojiCount * 16 + regularChars * 7; // Content width only, CSS handles padding
          maxPrefixLength = Math.max(maxPrefixLength, estimatedWidth);
        }
      });
    }

    // Set minimum width of 20px, maximum based on responsive design (85px desktop, 70px mobile)
    // For signature generation, we'll use the desktop width as default (85px)
    // since email clients will apply their own responsive behavior
    const prefixWidth = prefixes.enabled ? Math.max(20, Math.min(85, maxPrefixLength)) : 0;

    contactHtml += '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; margin: 0;">';
    contactItems.forEach(item => {
      const prefixCell =
        prefixes.enabled && item.prefix
          ? `<td style="padding: 0 4px 0 0; vertical-align: top; width: ${prefixWidth}px; color: ${design.textColor}; font-size: 13px; line-height: 1.4; font-family: ${design.secondaryFont};">${item.prefix}</td>`
          : "";
      const contentPadding = prefixes.enabled && item.prefix ? "padding: 0;" : "padding: 0;";

      contactHtml += `<tr>
                ${prefixCell}
                <td style="${contentPadding} vertical-align: top; color: ${design.textColor}; font-size: 13px; line-height: 1.4; font-family: ${design.secondaryFont};">${item.content}</td>
            </tr>`;
    });
    contactHtml += "</table>";
  }

  return contactHtml;
}

// Classic Layout - Logo left, content right
function generateClassicSignature(config) {
  const contactInfo = generateContactInfo(config);
  const disclaimersHtml = generateDisclaimersHtml(config);
  const { personal, design } = config;

  // Company line (only shown if company is provided)
  const companyLine =
    personal.company && personal.company.trim()
      ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>`
      : "";

  // Logo cell (only shown if logo is enabled)
  const logoCell = design.logoEnabled
    ? `<td style="padding: 0; vertical-align: middle; width: 90px;">
            <img src="${design.logoUrl}" alt="Logo" style="display: block; width: 80px; height: auto; border: 0; border-radius: 4px;" width="80">
        </td>`
    : "";

  const textPadding = design.logoEnabled ? "padding: 0 0 0 20px;" : "padding: 0;";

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
                        ${disclaimersHtml}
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
  const disclaimersHtml = generateDisclaimersHtml(config);
  const { personal, design } = config;

  // Company line (only shown if company is provided)
  const companyLine =
    personal.company && personal.company.trim()
      ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>`
      : "";

  // Logo section (only shown if logo is enabled)
  const logoSection = design.logoEnabled
    ? `<img src="${design.logoUrl}" alt="Logo" style="display: block; width: 120px; height: auto; border: 0; border-radius: 6px; margin: 0 0 15px 0;" width="120">`
    : "";

  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important;">
    <tr>
        <td style="padding: 0; text-align: left;">
            ${logoSection}
            <div style="color: ${design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.primaryFont};">${personal.name}</div>
            <div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${design.secondaryFont};">${personal.title}</div>
            ${companyLine}
            <div style="border-top: 1px solid #e0e0e0; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>
            ${contactInfo}
            ${disclaimersHtml}
        </td>
    </tr>
</table>`;
}

// Custom Layout - User-defined template
function generateCustomSignature(config) {
  const contactInfo = generateContactInfo(config);
  const disclaimersHtml = generateDisclaimersHtml(config);
  const { personal, design, customLayout } = config;

  // Replace placeholders in custom template
  let customHtml = customLayout.template;

  // Personal information placeholders
  customHtml = customHtml.replace(/{{name}}/g, personal.name);
  customHtml = customHtml.replace(/{{title}}/g, personal.title);
  customHtml = customHtml.replace(/{{company}}/g, personal.company);

  // Handle address with respect to single-line flag
  let formattedAddress;
  if (personal.addressSingleLine) {
    // Single line: join with commas
    const addressLines = personal.address
      .split("\n")
      .map(line => line.trim())
      .filter(line => line);
    formattedAddress = addressLines.join(", ");
  } else {
    // Multi-line: join with <br> tags
    formattedAddress = personal.address.replace(/\n/g, "<br>");
  }
  customHtml = customHtml.replace(/{{address}}/g, formattedAddress);

  customHtml = customHtml.replace(/{{phone}}/g, personal.phone);
  customHtml = customHtml.replace(/{{email}}/g, personal.email);
  customHtml = customHtml.replace(/{{website}}/g, personal.website);

  // Prefix placeholders - respect usePrefixes setting
  if (config.usePrefixes) {
    customHtml = customHtml.replace(/{{addressPrefix}}/g, config.prefixes.address);
    customHtml = customHtml.replace(/{{phonePrefix}}/g, config.prefixes.phone);
    customHtml = customHtml.replace(/{{emailPrefix}}/g, config.prefixes.email);
    customHtml = customHtml.replace(/{{websitePrefix}}/g, config.prefixes.website);
  } else {
    // Replace prefix placeholders with empty strings if prefixes are disabled
    customHtml = customHtml.replace(/{{addressPrefix}}:/g, "");
    customHtml = customHtml.replace(/{{phonePrefix}}:/g, "");
    customHtml = customHtml.replace(/{{emailPrefix}}:/g, "");
    customHtml = customHtml.replace(/{{websitePrefix}}:/g, "");
    customHtml = customHtml.replace(/{{addressPrefix}}/g, "");
    customHtml = customHtml.replace(/{{phonePrefix}}/g, "");
    customHtml = customHtml.replace(/{{emailPrefix}}/g, "");
    customHtml = customHtml.replace(/{{websitePrefix}}/g, "");
  }

  // Design placeholders
  customHtml = customHtml.replace(/{{logoUrl}}/g, design.logoUrl);
  customHtml = customHtml.replace(/{{primaryColor}}/g, design.primaryColor);
  customHtml = customHtml.replace(/{{secondaryColor}}/g, design.secondaryColor);
  customHtml = customHtml.replace(/{{textColor}}/g, design.textColor);
  customHtml = customHtml.replace(/{{primaryFont}}/g, design.primaryFont);
  customHtml = customHtml.replace(/{{secondaryFont}}/g, design.secondaryFont);

  // Contact info block
  customHtml = customHtml.replace(/{{contactInfo}}/g, contactInfo);

  // Disclaimers block
  customHtml = customHtml.replace(/{{disclaimers}}/g, disclaimersHtml);

  // Company line (conditional)
  const companyLine =
    personal.company && personal.company.trim()
      ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>`
      : "";
  customHtml = customHtml.replace(/{{companyLine}}/g, companyLine);

  // Logo section (conditional)
  const logoSection = design.logoEnabled
    ? `<img src="${design.logoUrl}" alt="Logo" style="height: 45px; width: auto; border-radius: 6px; margin-right: 15px;" />`
    : "";
  customHtml = customHtml.replace(/{{logoSection}}/g, logoSection);

  // Logo section for creative template (smaller, rounded)
  const creativeLogoSection = design.logoEnabled
    ? `<img src="${design.logoUrl}" alt="Logo" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover; margin-right: 15px;">`
    : "";
  customHtml = customHtml.replace(/{{creativeLogo}}/g, creativeLogoSection);

  // Logo column for table layouts (conditional)
  const logoColumn = design.logoEnabled
    ? `<td style="padding: 0; vertical-align: top; border-right: 3px solid ${design.primaryColor}; padding-right: 15px;">
            <img src="${design.logoUrl}" alt="Logo" style="width: 80px; height: auto; display: block;">
        </td>`
    : "";
  customHtml = customHtml.replace(/{{logoColumn}}/g, logoColumn);

  // Text padding for layouts with/without logo
  const textPadding = design.logoEnabled ? "padding: 0 0 0 15px;" : "padding: 0;";
  customHtml = customHtml.replace(/{{textPadding}}/g, textPadding);

  // Company badge (show company name only if company is set)
  const companyBadge = personal.company && personal.company.trim() ? personal.company : "";
  customHtml = customHtml.replace(/{{companyBadge}}/g, companyBadge);

  // Company badge section (conditional display)
  const companyBadgeSection =
    personal.company && personal.company.trim()
      ? `<div style="background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 15px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">${personal.company}</div>`
      : "";
  customHtml = customHtml.replace(/{{companyBadgeSection}}/g, companyBadgeSection);

  // Website URL for links (ensure it has protocol)
  const websiteUrl =
    personal.website && personal.website.trim()
      ? personal.website.startsWith("http")
        ? personal.website
        : `https://${personal.website}`
      : "";
  customHtml = customHtml.replace(/{{websiteUrl}}/g, websiteUrl);

  // Connect section (conditional display if website exists)
  const connectSection =
    personal.website && personal.website.trim()
      ? `<div style="margin: 16px 0; text-align: center;">
      <a href="${websiteUrl}" target="_blank" style="text-decoration: none;">
        <div style="display: inline-block; padding: 8px 16px; background: linear-gradient(45deg, ${design.primaryColor}, ${design.secondaryColor}); border-radius: 20px; color: white; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
          Connect with Us
        </div>
      </a>
    </div>`
      : "";
  customHtml = customHtml.replace(/{{connectSection}}/g, connectSection);

  // Handle conditional company badge - remove the entire div if no company
  if (!personal.company || !personal.company.trim()) {
    // Remove company badge div with Handlebars-style conditional
    customHtml = customHtml.replace(/\{\{#if company\}\}.*?<div[^>]*companyBadge[^>]*>.*?<\/div>\{\{\/if\}\}/g, "");
  } else {
    // Remove Handlebars conditional markers but keep content
    customHtml = customHtml.replace(/\{\{#if company\}\}/g, "");
    customHtml = customHtml.replace(/\{\{\/if\}\}/g, "");
  }

  // Handle conditional website connect button - remove if no website
  if (!personal.website || !personal.website.trim()) {
    // Remove website connect button with Handlebars-style conditional
    customHtml = customHtml.replace(
      /\{\{#if website\}\}.*?<div[^>]*Connect with Us[^>]*>.*?<\/div>.*?<\/a>.*?<\/div>\{\{\/if\}\}/gs,
      ""
    );
  } else {
    // Remove Handlebars conditional markers but keep content
    customHtml = customHtml.replace(/\{\{#if website\}\}/g, "");
    customHtml = customHtml.replace(/\{\{\/if\}\}/g, "");
  }

  // Handle logo visibility - hide logo elements if logoEnabled is false
  if (!design.logoEnabled) {
    // Remove img tags that reference logoUrl
    customHtml = customHtml.replace(/<img[^>]*src="[^"]*{{logoUrl}}[^"]*"[^>]*\/?>/gi, "");
    customHtml = customHtml.replace(/<img[^>]*{{logoUrl}}[^>]*\/?>/gi, "");
    // Remove table cells or divs that only contain logo elements
    customHtml = customHtml.replace(/<td[^>]*>\s*<!--[^>]*Logo[^>]*-->\s*<img[^>]*\/?>\s*<\/td>/gi, "");
    customHtml = customHtml.replace(/<td[^>]*>\s*<img[^>]*\/?>\s*<\/td>/gi, "");
    // Also handle any remaining logo URL references
    customHtml = customHtml.replace(/{{logoUrl}}/g, "");
  }

  return customHtml;
}

// Minimal Layout - Clean with accent border
function generateMinimalSignature(config) {
  const contactInfo = generateContactInfo(config);
  const disclaimersHtml = generateDisclaimersHtml(config);

  // Company line (only shown if company is provided)
  const companyLine =
    config.personal.company && config.personal.company.trim()
      ? `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.secondaryFont};">${config.personal.company}</div>`
      : "";

  // Logo section (only shown if logo is enabled)
  const logoSection = config.design.logoEnabled
    ? `<img src="${config.design.logoUrl}" alt="Logo" style="display: block; width: 60px; height: 60px; border: 0; border-radius: 50%; margin: 10px 0 0 0; object-fit: cover;" width="60" height="60">`
    : "";

  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border-left: 4px solid ${config.design.primaryColor};">
    <tr>
        <td style="padding: 0 0 0 20px;">
            <div style="color: ${config.design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.primaryFont};">${config.personal.name}</div>
            <div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${config.design.secondaryFont};">${config.personal.title}</div>
            ${companyLine}
            ${contactInfo}
            ${disclaimersHtml}
            ${logoSection}
        </td>
    </tr>
</table>`;
}

// Professional Card Layout
function generateCardSignature(config) {
  const contactInfo = generateContactInfo(config);
  const disclaimersHtml = generateDisclaimersHtml(config);

  // Company line (only shown if company is provided)
  const companyLine =
    config.personal.company && config.personal.company.trim()
      ? `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.secondaryFont};">${config.personal.company}</div>`
      : "";

  // Logo section (only shown if logo is enabled)
  const logoColumn = config.design.logoEnabled
    ? `<td style="padding: 0; vertical-align: top; width: 90px;">
            <img src="${config.design.logoUrl}" alt="Logo" style="display: block; width: 70px; height: auto; border: 0; border-radius: 8px;" width="70">
        </td>`
    : "";

  // Adjust content column padding based on logo visibility
  const contentPadding = config.design.logoEnabled ? "0 0 0 20px" : "0";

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
                        ${disclaimersHtml}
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
  const previewContainer = document.getElementById("previewContainer");
  const htmlCodeDisplay = document.getElementById("htmlCodeDisplay");

  try {
    // Get the clean HTML code from the code display
    const htmlToCopy = htmlCodeDisplay.textContent;

    // For modern browsers with Clipboard API
    if (navigator.clipboard && window.ClipboardItem) {
      const blob = new Blob([htmlToCopy], { type: "text/html" });
      const textBlob = new Blob([htmlToCopy], { type: "text/plain" });
      const clipboardItem = new ClipboardItem({
        "text/html": blob,
        "text/plain": textBlob
      });
      await navigator.clipboard.write([clipboardItem]);
    } else {
      // Fallback for older browsers
      await navigator.clipboard.writeText(htmlToCopy);
    }

    // Visual feedback
    previewContainer.classList.add("copying");
    const copyButton = document.querySelector(".preview-panel .btn-primary");
    const originalText = copyButton.textContent;
    copyButton.textContent = t.copied;

    setTimeout(() => {
      previewContainer.classList.remove("copying");
      copyButton.textContent = originalText;
    }, 1500);
  } catch (err) {
    console.error("Error copying signature:", err);

    // Fallback: Copy the HTML code text
    try {
      const htmlCodeDisplay = document.getElementById("htmlCodeDisplay");
      const range = document.createRange();
      range.selectNode(htmlCodeDisplay);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);

      document.execCommand("copy");
      selection.removeAllRanges();

      // Visual feedback
      previewContainer.classList.add("copying");
      const copyButton = document.querySelector(".preview-panel .btn-primary");
      const originalText = copyButton.textContent;
      copyButton.textContent = t.copied;

      setTimeout(() => {
        previewContainer.classList.remove("copying");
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

  // Get disclaimers from the form
  const disclaimers = [];
  document.querySelectorAll(".disclaimer-item").forEach(item => {
    const text = item.querySelector(".disclaimer-text").value;
    const format = item.querySelector(".disclaimer-format").value;
    const color = item.querySelector(".disclaimer-color").value;
    if (text.trim()) {
      disclaimers.push({ text: text.trim(), format, color });
    }
  });

  const settings = {
    name: nameInput.value,
    title: titleInput.value,
    company: companyInput.value,
    address: addressInput.value,
    addressSingleLine: addressSingleLineInput.checked,
    phone: phoneInput.value,
    email: emailInput.value,
    website: websiteInput.value,
    logoUrl: logoInput.value,
    primaryColor: primaryColorInput.value,
    secondaryColor: secondaryColorInput.value,
    textColor: textColorInput.value,
    primaryFont: primaryFontInput.value,
    secondaryFont: secondaryFontInput.value,
    layout: currentLayout,
    usePrefixes: usePrefixesInput.checked,
    logoEnabled: logoEnabledInput.checked,
    addressPrefix: addressPrefixInput.value,
    phonePrefix: phonePrefixInput.value,
    emailPrefix: emailPrefixInput.value,
    websitePrefix: websitePrefixInput.value,
    disclaimers: disclaimers,
    language: currentLanguage,
    theme: currentTheme
  };

  localStorage.setItem("emailSignatureSettings", JSON.stringify(settings));

  // Visual feedback
  const saveBtn = document.querySelector(".btn-success");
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
    localStorage.setItem("emailSignatureSettings", JSON.stringify(settings));
  }, 1000);
}

// Load settings from localStorage
function loadSettings() {
  const saved = localStorage.getItem("emailSignatureSettings");
  if (!saved) return;

  try {
    const settings = JSON.parse(saved);

    nameInput.value = settings.name || "";
    titleInput.value = settings.title || "";
    companyInput.value = settings.company || "";
    addressInput.value = settings.address || "";
    addressSingleLineInput.checked = settings.addressSingleLine || false;
    phoneInput.value = settings.phone || "";
    emailInput.value = settings.email || "";
    websiteInput.value = settings.website || "";
    primaryColorInput.value = settings.primaryColor || "#3498db";
    secondaryColorInput.value = settings.secondaryColor || "#7f8c8d";
    textColorInput.value = settings.textColor || "#666666";

    // Set logo after primary color to ensure dynamic placeholder
    const defaultLogoUrl = generatePlaceholderLogoUrl(
      primaryColorInput.value,
      secondaryColorInput.value,
      nameInput.value
    );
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
    if (settings.addressPrefix) {
      addressPrefixInput.value = settings.addressPrefix;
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

    // Load disclaimers
    if (settings.disclaimers && Array.isArray(settings.disclaimers)) {
      // Clear existing disclaimers
      disclaimersContainer.innerHTML = "";
      // Add saved disclaimers
      settings.disclaimers.forEach(disclaimer => {
        addDisclaimerFieldWithData(disclaimer.text, disclaimer.format, disclaimer.color);
      });
    }

    if (settings.layout) {
      currentLayout = settings.layout;
      signatureConfig.layout = settings.layout;
      layoutOptions.forEach(option => {
        option.classList.toggle("active", option.dataset.layout === currentLayout);
      });
    }

    // Load language and theme
    if (settings.language) {
      currentLanguage = settings.language;
      localStorage.setItem("emailSignatureLanguage", currentLanguage);
    }

    if (settings.theme) {
      currentTheme = settings.theme;
      localStorage.setItem("emailSignatureTheme", currentTheme);
    }
  } catch (e) {
    console.error("Error loading settings:", e);
  }
}

// Reset form
function resetForm() {
  const t = translations[currentLanguage];
  if (confirm(t.reset_confirm)) {
    nameInput.value = "";
    titleInput.value = "";
    addressInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
    websiteInput.value = "";
    primaryColorInput.value = "#3498db";
    secondaryColorInput.value = "#7f8c8d";

    // Set logo after primary color to ensure dynamic placeholder
    const defaultLogoUrl = generatePlaceholderLogoUrl(
      primaryColorInput.value,
      secondaryColorInput.value,
      nameInput.value
    );
    logoInput.value = defaultLogoUrl;
    logoInput.placeholder = defaultLogoUrl;
    primaryFontInput.value = "Arial, sans-serif";
    secondaryFontInput.value = "Arial, sans-serif";

    currentLayout = "classic";
    layoutOptions.forEach(option => {
      option.classList.toggle("active", option.dataset.layout === currentLayout);
    });

    // Reset prefix settings
    usePrefixesInput.checked = true;
    phonePrefixInput.value = "Tel:";
    emailPrefixInput.value = "E-Mail:";
    websitePrefixInput.value = "Web:";

    localStorage.removeItem("emailSignatureSettings");
    togglePrefixes();
    updatePreview();
  }
}

// Tab switching functionality
function showTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach(content => {
    content.classList.remove("active");
  });

  // Remove active class from all tabs
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.remove("active");
  });

  // Show selected tab content
  const selectedContent = document.getElementById(tabName + "-tab");
  if (selectedContent) {
    selectedContent.classList.add("active");
  }

  // Add active class to clicked tab
  const clickedTab = event ? event.target : document.querySelector(`[onclick="showTab('${tabName}')"]`);
  if (clickedTab) {
    clickedTab.classList.add("active");
  }
}

// Custom Layout Functions
function toggleCustomLayoutSection() {
  const isCustomLayout = currentLayout === "custom";
  customLayoutSection.style.display = isCustomLayout ? "block" : "none";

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
  let template = "";

  switch (type) {
    case "simple":
      template = `<div style="font-family: {{primaryFont}}; color: {{primaryColor}}; padding: 10px;">
    <h2 style="margin: 0; font-size: 18px;">{{name}}</h2>
    <p style="margin: 5px 0; color: {{secondaryColor}};">{{title}}</p>
    {{companyLine}}
    <div style="margin-top: 10px;">
        {{contactInfo}}
    </div>
</div>`;
      break;

    case "corporate":
      template = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: {{secondaryFont}};">
    <tr>
        {{logoColumn}}
        <td style="{{textPadding}} vertical-align: top;">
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

    case "creative":
      template = `<div style="background: linear-gradient(135deg, {{primaryColor}}22 0%, {{secondaryColor}}22 100%); padding: 20px; border-radius: 10px; font-family: {{primaryFont}};">
    <div style="display: flex; align-items: center; margin-bottom: 15px;">
        {{creativeLogo}}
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

    case "maximum":
    case "showcase":
      template = `<!-- Maximum Feature Showcase Signature Template -->
<div style="font-family: {{primaryFont}}; max-width: 600px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border: 2px solid {{primaryColor}}; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">

  <!-- Header Section with Brand Colors -->
  <div style="background: linear-gradient(90deg, {{primaryColor}} 0%, {{secondaryColor}} 100%); padding: 16px 20px; border-radius: 10px 10px 0 0; color: white;">
    <table cellpadding="0" cellspacing="0" style="width: 100%;">
      <tr>
        <td style="vertical-align: middle;">
          <!-- Logo with conditional display -->
          {{logoSection}}
        </td>
        <td style="text-align: right; vertical-align: middle;">
          {{companyBadgeSection}}
        </td>
      </tr>
    </table>
  </div>

  <!-- Main Content Area -->
  <div style="padding: 20px;">

    <!-- Name and Title with Dynamic Styling -->
    <div style="margin-bottom: 16px;">
      <h2 style="margin: 0; color: {{textColor}}; font-family: {{primaryFont}}; font-size: 24px; font-weight: 600; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">
        {{name}}
      </h2>
      <div style="color: {{secondaryColor}}; font-family: {{secondaryFont}}; font-size: 16px; font-weight: 500; margin-top: 4px; letter-spacing: 0.5px;">
        {{title}}
      </div>
    </div>

    <!-- Company Information with Conditional Display -->
    <!-- Company line removed to avoid duplication with header badge -->

    <!-- Enhanced Contact Grid with All Prefix Options -->
    <div style="margin: 18px 0; padding: 16px; background: rgba({{primaryColor}}, 0.05); border-radius: 8px; border-left: 4px solid {{primaryColor}};">
      {{contactInfo}}
    </div>

    <!-- Social Media Icons Section (placeholder for future extension) -->
    {{connectSection}}

  </div>

  <!-- Footer with Disclaimers -->
  <div style="background: #f8f9fa; padding: 14px 20px; border-top: 1px solid #dee2e6; border-radius: 0 0 10px 10px;">
    <div style="font-family: {{secondaryFont}}; font-size: 11px; line-height: 1.4; color: #6c757d;">
      {{disclaimers}}
    </div>
  </div>

  <!-- Decorative Bottom Accent -->
  <div style="height: 4px; background: linear-gradient(90deg, {{primaryColor}} 0%, {{secondaryColor}} 50%, {{primaryColor}} 100%); border-radius: 0 0 10px 10px;"></div>

</div>`;
      break;
  }

  customTemplateInput.value = template;
  signatureConfig.customLayout.template = template;
  updatePreview();
}

// Generate initials from name for logo placeholder
function generateInitials(name) {
  if (!name || !name.trim()) return "LOGO";

  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    // Single word - just take first letter
    return parts[0].charAt(0).toUpperCase();
  }

  // Multiple parts - take first letter of first part and handle last part specially
  let initials = parts[0].charAt(0).toUpperCase();

  const lastName = parts[parts.length - 1];
  if (lastName.includes("-")) {
    // Last name contains hyphen - take first letter of each hyphenated part
    const hyphenatedParts = lastName.split("-");
    initials += hyphenatedParts.map(part => part.charAt(0).toUpperCase()).join("");
  } else {
    // Regular last name - just take first letter
    initials += lastName.charAt(0).toUpperCase();
  }

  return initials;
}

// Generate dynamic placeholder logo URL based on colors and name
function generatePlaceholderLogoUrl(primaryColor = "#3498db", secondaryColor = "#7f8c8d", name = "") {
  // Remove the # from colors if present
  const cleanPrimaryColor = primaryColor.replace("#", "");
  const cleanSecondaryColor = secondaryColor.replace("#", "");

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
  if (logoInput.value.includes("placehold.co") || logoInput.value === "") {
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
