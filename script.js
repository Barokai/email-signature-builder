// Email Signature Builder - Main Script
// For URL parameter documentation, see URL-PARAMETERS.md
// For complete feature documentation, see README.md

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
    logo_help: "Absolute URL to a PNG or JPG logo, recommended size 120x60px. Leave empty for a logo with your initials.",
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
    placeholder_reference_title: '<span class="collapse-icon">▶</span> Available Placeholders',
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
    template_management_title: "Template Management",
    select_template: "Select Template",
    template_select_placeholder: "Choose a template...",
    upload_template: "Upload Template File",
    upload_template_help: "Upload a JSON template file for temporary use. It will be saved to your browser storage.",
    save_current_template: "💾 Save Current",
    export_template: "📤 Export",
    clear_template: "🗑️ Clear",
    template_saved: "✅ Template Saved!",
    template_exported: "✅ Template Exported!",
    template_cleared: "✅ Template Cleared!",
    template_loaded: "✅ Template Loaded!",
    template_upload_error: "❌ Failed to upload template",
    reset: "🔄 Reset",
    color_sets: "Color sets",
    preset_blue: "Blue",
    preset_green: "Green",
    preset_burgundy: "Burgundy",
    preset_graphite: "Graphite",
    signature_background: "Signature background",
    variant_light: "Light",
    variant_dark: "Dark",
    contrast_warning: "⚠️ One of these colors is hard to read on the signature background.",
    placeholder_background_color: "Background color",
    autosave_hint: "Changes are saved automatically in this browser.",
    view_edit: "✏️ Edit",
    view_preview: "👁️ Preview",
    paste_help_title: "How to add the signature to your email program",
    paste_gmail: "Gmail: Settings (gear) → See all settings → General → Signature → Create new → paste → Save changes.",
    paste_outlook: "Outlook (new and web): Settings → Accounts → Signatures → paste → Save.",
    paste_outlook_classic: "Outlook (classic): File → Options → Mail → Signatures → New → paste → OK.",
    paste_apple: "Apple Mail: Settings → Signatures → + → turn off “Always match my default message font” → paste.",
    light_inbox: "Light inbox",
    dark_inbox: "Dark inbox (simulated)",
    dark_inbox_hint: "Each email program recolors differently. Send yourself a test mail to be sure.",
    template_empty: "There is no template content to save.",
    template_name_prompt: "Template name:",
    template_save_error: "The template could not be saved.",
    template_none_selected: "No template selected.",
    template_group_built_in: "Built-in",
    template_group_custom: "Saved",
    template_group_uploaded: "Uploaded",
    apply_shared: "Apply the colors, fonts and prefixes from this link? Your texts stay as they are.",
    logo_colors: "🎨 Colors from logo",
    logo_colors_file: "📁 Colors from image file",
    logo_colors_done: "✅ Colors taken from the image",
    logo_colors_none: "No usable color found in the image.",
    logo_colors_blocked: "The image could not be read. Choose it as a file instead.",
    preview_title: "Live Preview & HTML Code",
    preview_subtitle: "How your email signature will look and the HTML code:",
    visual_preview: "📧 Visual Preview",
    html_code: "🔧 HTML Code",
    copy_signature: "📋 Copy Signature",
    share_layout: "🔗 Share Layout",
    share_layout_help: "Generate a shareable URL with current layout and template configuration",
    copied: "✅ Copied!",
    reset_confirm: "Reset all inputs?",
    copy_error: "Copy failed. Please copy the HTML code manually from the right panel.",
    url_copied: "✅ Shareable URL copied to clipboard!",
    copy_failed: "❌ Failed to copy URL. Please copy manually:",
    theme_label: "Theme",
    theme_system: "System",
    theme_dark: "Dark",
    theme_light: "Light"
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
    logo_help: "Absolute URL zu einem PNG- oder JPG-Logo, empfohlen 120x60px. Leer lassen für ein Logo mit Ihren Initialen.",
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
    placeholder_reference_title: '<span class="collapse-icon">▶</span> Verfügbare Platzhalter',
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
    template_management_title: "Template-Verwaltung",
    select_template: "Template auswählen",
    template_select_placeholder: "Template wählen...",
    upload_template: "Template-Datei hochladen",
    upload_template_help:
      "Laden Sie eine JSON-Template-Datei für temporäre Nutzung hoch. Sie wird in Ihrem Browser-Speicher gespeichert.",
    save_current_template: "💾 Aktuelles speichern",
    export_template: "📤 Exportieren",
    clear_template: "🗑️ Leeren",
    template_saved: "✅ Template gespeichert!",
    template_exported: "✅ Template exportiert!",
    template_cleared: "✅ Template geleert!",
    template_loaded: "✅ Template geladen!",
    template_upload_error: "❌ Template-Upload fehlgeschlagen",
    reset: "🔄 Zurücksetzen",
    color_sets: "Farbsets",
    preset_blue: "Blau",
    preset_green: "Grün",
    preset_burgundy: "Bordeaux",
    preset_graphite: "Graphit",
    signature_background: "Hintergrund der Signatur",
    variant_light: "Hell",
    variant_dark: "Dunkel",
    contrast_warning: "⚠️ Eine dieser Farben ist auf dem Signatur-Hintergrund schwer lesbar.",
    placeholder_background_color: "Hintergrundfarbe",
    autosave_hint: "Änderungen werden automatisch in diesem Browser gespeichert.",
    view_edit: "✏️ Bearbeiten",
    view_preview: "👁️ Vorschau",
    paste_help_title: "So fügen Sie die Signatur in Ihr E-Mail-Programm ein",
    paste_gmail: "Gmail: Einstellungen (Zahnrad) → Alle Einstellungen aufrufen → Allgemein → Signatur → Neu erstellen → einfügen → Änderungen speichern.",
    paste_outlook: "Outlook (neu und Web): Einstellungen → Konten → Signaturen → einfügen → Speichern.",
    paste_outlook_classic: "Outlook (klassisch): Datei → Optionen → E-Mail → Signaturen → Neu → einfügen → OK.",
    paste_apple: "Apple Mail: Einstellungen → Signaturen → + → „Immer meine Standardschrift verwenden“ abwählen → einfügen.",
    light_inbox: "Helles Postfach",
    dark_inbox: "Dunkles Postfach (simuliert)",
    dark_inbox_hint: "Jedes E-Mail-Programm färbt anders um. Zur Sicherheit eine Testmail an sich selbst senden.",
    template_empty: "Es gibt keinen Template-Inhalt zum Speichern.",
    template_name_prompt: "Name des Templates:",
    template_save_error: "Das Template konnte nicht gespeichert werden.",
    template_none_selected: "Kein Template ausgewählt.",
    template_group_built_in: "Mitgeliefert",
    template_group_custom: "Gespeichert",
    template_group_uploaded: "Hochgeladen",
    apply_shared: "Farben, Schriften und Präfixe aus diesem Link übernehmen? Ihre Texte bleiben unverändert.",
    logo_colors: "🎨 Farben aus Logo",
    logo_colors_file: "📁 Farben aus Bilddatei",
    logo_colors_done: "✅ Farben aus dem Bild übernommen",
    logo_colors_none: "Keine passende Farbe im Bild gefunden.",
    logo_colors_blocked: "Das Bild konnte nicht gelesen werden. Wählen Sie es stattdessen als Datei.",
    preview_title: "Live Vorschau & HTML Code",
    preview_subtitle: "So wird Ihre E-Mail-Signatur aussehen und der HTML-Code dazu:",
    visual_preview: "📧 Visuelle Vorschau",
    html_code: "🔧 HTML Code",
    copy_signature: "📋 Signatur kopieren",
    share_layout: "🔗 Layout teilen",
    share_layout_help: "Teilbare URL mit aktueller Layout- und Template-Konfiguration erstellen",
    copied: "✅ Kopiert!",
    reset_confirm: "Alle Eingaben zurücksetzen?",
    copy_error: "Kopieren fehlgeschlagen. Bitte kopieren Sie den HTML-Code manuell aus dem rechten Fenster.",
    url_copied: "✅ Teilbare URL in Zwischenablage kopiert!",
    copy_failed: "❌ URL kopieren fehlgeschlagen. Bitte manuell kopieren:",
    theme_label: "Design",
    theme_system: "System",
    theme_dark: "Dunkel",
    theme_light: "Hell"
  }
};

// Color sets for the signature, each for a light (white) and a dark background. All text colors have a contrast of at
// least 4.5:1 on their background. They end up as plain hex values in the HTML, which every email client understands.
const colorPresets = {
  blue: {
    light: { primary: "#1f5fa8", secondary: "#4a5568", text: "#374151" },
    dark: { primary: "#7cb8ff", secondary: "#b6c2d4", text: "#e5e9f0", background: "#172033" }
  },
  green: {
    light: { primary: "#1e6b47", secondary: "#4b5d55", text: "#333f3a" },
    dark: { primary: "#6fd3a4", secondary: "#b3c6bd", text: "#e4ede8", background: "#14231d" }
  },
  burgundy: {
    light: { primary: "#9b2c3b", secondary: "#5f5257", text: "#3d3539" },
    dark: { primary: "#ff9aa8", secondary: "#cdbbc0", text: "#f0e6e8", background: "#261a1d" }
  },
  graphite: {
    light: { primary: "#1f2937", secondary: "#4b5563", text: "#374151" },
    dark: { primary: "#f3f4f6", secondary: "#c2c6cd", text: "#e2e4e8", background: "#1f2023" }
  }
};
// The defaults up to 1.8.x, replaced by the readable ones if they were never changed
const oldDefaultColors = ["#3498db", "#7f8c8d", "#666666"];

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
      primaryColor: colorPresets.blue.light.primary,
      secondaryColor: colorPresets.blue.light.secondary,
      textColor: colorPresets.blue.light.text,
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

    const personal = {
      name: nameInput.value,
      title: titleInput.value,
      company: companyInput.value,
      address: addressInput.value,
      phone: phoneInput.value,
      email: emailInput.value,
      website: websiteInput.value
    };
    // The sample is only shown while nothing is filled in. After that, an empty field is left out.
    const isSample = Object.values(personal).every(value => !value.trim());
    if (isSample) {
      ["name", "title", "address", "phone", "email", "website"].forEach(key => {
        personal[key] = t[`${key}_placeholder`];
      });
    }
    Object.assign(this.personal, personal);
    this.personal.addressSingleLine = addressSingleLineInput ? addressSingleLineInput.checked : false;

    const ownLogoUrl = isDefaultLogoUrl(logoInput.value) ? "" : logoInput.value.trim();
    // Without an own logo, the initials logo stands in, as soon as there is a name to take them from
    const logoUrl = ownLogoUrl || (isSample || personal.name.trim() ? logoInput.placeholder : "");
    const logoWanted = logoEnabledInput ? logoEnabledInput.checked : true;
    this.design.logoUrl = logoWanted ? logoUrl : "";
    this.design.logoEnabled = logoWanted && Boolean(logoUrl);
    this.design.primaryColor = primaryColorInput.value;
    this.design.secondaryColor = secondaryColorInput.value;
    this.design.textColor = textColorInput.value;
    this.design.primaryFont = primaryFontInput.value;
    this.design.secondaryFont = secondaryFontInput.value;
    this.design.backgroundColor = signatureBackground(); // Empty for the light variant
    this.design.surfaceColor = this.design.backgroundColor || "#ffffff";
    this.design.lineColor = this.design.backgroundColor ? "#4a5060" : "#e0e0e0";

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
let currentPreset = "blue";
let darkSignature = false;
let savedTemplateId = ""; // Selected template from the saved settings, until the templates are loaded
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

function signatureBackground() {
  return darkSignature ? colorPresets[currentPreset].dark.background : "";
}

function presetColors() {
  return colorPresets[currentPreset][darkSignature ? "dark" : "light"];
}

function usesPresetColors() {
  const colors = presetColors();
  return (
    primaryColorInput.value === colors.primary &&
    secondaryColorInput.value === colors.secondary &&
    textColorInput.value === colors.text
  );
}

// Choose a color set and variant. Own colors are kept when only the variant changes.
function selectColors(preset, dark) {
  const replaceColors = preset !== currentPreset || usesPresetColors();
  currentPreset = preset;
  darkSignature = dark;

  if (replaceColors) {
    const colors = presetColors();
    primaryColorInput.value = colors.primary;
    secondaryColorInput.value = colors.secondary;
    textColorInput.value = colors.text;
  }

  updateColorIndicators();
  updateLogoPlaceholder(); // Also updates the preview
  autoSaveSettings();
}

function contrastRatio(first, second) {
  const luminance = hex => {
    const [r, g, b] = [1, 3, 5].map(start => {
      const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
      return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [low, high] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

// The most frequent colors of an image, strongest first. White and transparent pixels don't count.
function dominantColors(image) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0, 64, 64);
  const { data } = context.getImageData(0, 0, 64, 64);

  const buckets = new Map();
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, alpha] = data.slice(i, i + 4);
    if (alpha < 128 || Math.min(r, g, b) > 235) continue;
    const key = `${r >> 5},${g >> 5},${b >> 5}`;
    const bucket = buckets.get(key) || { r: 0, g: 0, b: 0, count: 0 };
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
    bucket.count++;
    buckets.set(key, bucket);
  }

  // Colorful areas win over larger gray or black ones
  return Array.from(buckets.values())
    .map(({ r, g, b, count }) => {
      const rgb = [r, g, b].map(sum => Math.round(sum / count));
      const chroma = (Math.max(...rgb) - Math.min(...rgb)) / 255;
      return { rgb, weight: count * (0.1 + chroma) };
    })
    .sort((first, second) => second.weight - first.weight)
    .map(entry => entry.rgb);
}

// Darken or lighten a color until it is readable on the signature background
function readableColor(rgb, background) {
  const toHex = channels => "#" + channels.map(c => Math.round(c).toString(16).padStart(2, "0")).join("");
  const target = darkSignature ? 255 : 0;
  let channels = rgb;
  while (contrastRatio(toHex(channels), background) < 4.5) {
    channels = channels.map(c => (Math.abs(target - c) < 1 ? target : c + (target - c) * 0.08));
  }
  return toHex(channels);
}

function applyImageColors(image) {
  const t = translations[currentLanguage];
  const colors = dominantColors(image);
  if (!colors.length) {
    showMessage(t.logo_colors_none, "error");
    return;
  }

  const background = signatureBackground() || "#ffffff";
  const distance = (first, second) => first.reduce((sum, c, i) => sum + Math.abs(c - second[i]), 0);
  const primary = colors[0];
  // A clearly different second color, otherwise a muted version of the first
  const gray = darkSignature ? 190 : 90;
  const secondary = colors.find(color => distance(color, primary) > 120) || primary.map(c => (c + gray * 2) / 3);

  primaryColorInput.value = readableColor(primary, background);
  secondaryColorInput.value = readableColor(secondary, background);
  textColorInput.value = presetColors().text;
  updateColorIndicators();
  updateLogoPlaceholder(); // Also updates the preview
  autoSaveSettings();
  showMessage(t.logo_colors_done);
}

// source: the logo URL or a data URL of a chosen file
function colorsFromImage(source) {
  const image = new Image();
  image.crossOrigin = "anonymous"; // Without this, the pixels of another site can't be read
  image.onload = () => applyImageColors(image);
  image.onerror = () => showMessage(translations[currentLanguage].logo_colors_blocked, "error");
  image.src = source;
}

function colorsFromLogoUrl() {
  const url = logoInput.value.trim();
  if (!url || isDefaultLogoUrl(url)) {
    document.getElementById("logoColorFile").click();
  } else {
    colorsFromImage(url);
  }
}

// Show which color set is in use, and warn about hard to read colors
function updateColorControls() {
  const matches = usesPresetColors();
  document.querySelectorAll("[data-preset]").forEach(button => {
    button.setAttribute("aria-pressed", String(matches && button.dataset.preset === currentPreset));
  });
  document.querySelectorAll("[data-variant]").forEach(button => {
    button.setAttribute("aria-pressed", String((button.dataset.variant === "dark") === darkSignature));
  });

  const background = signatureBackground() || "#ffffff";
  const lowContrast = [primaryColorInput, secondaryColorInput, textColorInput].some(
    input => contrastRatio(input.value, background) < 4.5
  );
  document.getElementById("contrastWarning").hidden = !lowContrast;
}

// Generate shareable URL with current layout and template
function generateShareableUrl() {
  const baseUrl = window.location.origin + window.location.pathname;
  const params = new URLSearchParams();

  // Add layout parameter
  params.set("layout", currentLayout);

  // Add template parameter if custom layout and template is loaded
  if (currentLayout === "custom" && templateManagerInstance) {
    const currentTemplate = templateManagerInstance.getCurrentTemplate();
    if (currentTemplate && currentTemplate.id) {
      params.set("template", currentTemplate.id);
    }
  }

  return `${baseUrl}?${params.toString()}#${sharedSettings()}`;
}

// Fields that can be shared through a link: looks only, no personal data
function sharedFields() {
  return {
    c1: primaryColorInput,
    c2: secondaryColorInput,
    c3: textColorInput,
    f1: primaryFontInput,
    f2: secondaryFontInput,
    pa: addressPrefixInput,
    pp: phonePrefixInput,
    pe: emailPrefixInput,
    pw: websitePrefixInput
  };
}

function sharedSwitches() {
  return { px: usePrefixesInput, al: addressSingleLineInput, lg: logoEnabledInput };
}

function sharedSettings() {
  const params = new URLSearchParams({ set: currentPreset, dark: darkSignature ? "1" : "0" });
  Object.entries(sharedFields()).forEach(([key, field]) => params.set(key, field.value));
  Object.entries(sharedSwitches()).forEach(([key, field]) => params.set(key, field.checked ? "1" : "0"));
  return params.toString();
}

// Apply the settings of a shared link, after asking
function applySharedSettings() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (!params.has("set")) return;
  // Remove them from the address, so a reload doesn't ask again
  history.replaceState(null, "", window.location.pathname + window.location.search);
  if (!confirm(translations[currentLanguage].apply_shared)) return;

  if (Object.hasOwn(colorPresets, params.get("set"))) currentPreset = params.get("set");
  darkSignature = params.get("dark") === "1";

  // Only values that the field itself offers are taken over
  Object.entries(sharedFields()).forEach(([key, field]) => {
    const value = params.get(key);
    if (value === null) return;
    const valid =
      field.tagName === "SELECT"
        ? Array.from(field.options).some(option => option.value === value)
        : /^#[0-9a-f]{6}$/i.test(value);
    if (valid) field.value = value;
  });
  Object.entries(sharedSwitches()).forEach(([key, field]) => {
    if (params.has(key)) field.checked = params.get(key) === "1";
  });

  updateColorIndicators();
  togglePrefixes();
  updateLogoPlaceholder(); // Also updates the preview
  autoSaveSettings();
}

// Copy shareable URL to clipboard
function copyShareableUrl() {
  const url = generateShareableUrl();

  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        showMessage(translations[currentLanguage].url_copied || "Shareable URL copied to clipboard!");
      })
      .catch(err => {
        console.error("Failed to copy URL:", err);
        fallbackCopyToClipboard(url);
      });
  } else {
    fallbackCopyToClipboard(url);
  }
}

// Fallback copy method for older browsers
function fallbackCopyToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  textArea.style.top = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand("copy");
    showMessage(translations[currentLanguage].url_copied || "Shareable URL copied to clipboard!");
  } catch (err) {
    console.error("Fallback copy failed:", err);
    showMessage(translations[currentLanguage].copy_failed || "Failed to copy URL. Please copy manually: " + text);
  }

  document.body.removeChild(textArea);
}

// Handle URL query parameters for direct layout/template loading
function handleQueryParameters() {
  const urlParams = new URLSearchParams(window.location.search);
  const layout = urlParams.get("layout");
  const template = urlParams.get("template");

  if (layout) {
    console.log(`Loading layout from URL: ${layout}`);

    // Validate layout parameter - handle aliases
    const validLayouts = ["classic", "modern", "minimal", "card", "professional", "custom"];
    let actualLayout = layout;

    // Handle aliases
    if (layout === "professional") {
      actualLayout = "card";
    }

    if (validLayouts.includes(layout) && ["classic", "modern", "minimal", "card", "custom"].includes(actualLayout)) {
      currentLayout = actualLayout;
      signatureConfig.layout = actualLayout;

      // Update layout buttons
      markActiveLayout();

      // Show or hide the custom editor (the saved layout may have been a different one)
      toggleCustomLayoutSection();

      // Handle custom layout with template parameter
      if (actualLayout === "custom" && template) {
        // Wait for template manager to be initialized with longer timeout
        setTimeout(() => {
          if (templateManagerInstance) {
            const availableTemplate = templateManagerInstance.getTemplate(template);
            if (availableTemplate) {
              loadTemplate(template);
            } else {
              console.warn(`Template "${template}" not found, showing custom layout editor`);
              toggleCustomLayoutSection();
            }
          } else {
            console.warn("Template manager not initialized, showing custom layout editor");
            toggleCustomLayoutSection();
          }
        }, 1000);
      } else if (actualLayout === "custom") {
        // Custom layout without template - show editor
        setTimeout(() => {
          toggleCustomLayoutSection();
        }, 100);
      }

      // Save the layout change
      autoSaveSettings();
    } else {
      console.warn(
        `Invalid layout parameter: ${layout}. Valid options: classic, modern, minimal, card/professional, custom`
      );
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", async function () {
  initializeElements();
  initializeLanguage();
  initializeTheme();

  // Initialize template manager (non-blocking)
  initializeTemplateManager().catch(error => {
    console.warn("Template manager initialization failed, continuing without templates:", error);
  });

  // Load saved settings first, so URL parameters only override layout and template
  loadSettings();
  handleQueryParameters();

  // Initialize logo placeholder with current primary color
  updateLogoPlaceholder();

  // Initialize placeholder grid state
  initializePlaceholderGrid();

  // Ensure signatureConfig layout is synced with currentLayout
  signatureConfig.layout = currentLayout;

  // Force toggle custom layout section if currentLayout is custom
  if (currentLayout === "custom") {
    setTimeout(() => {
      toggleCustomLayoutSection();
      updatePreview();
    }, 100);
  }

  // Force update signature config with current input values (including logoEnabled)
  signatureConfig.updateFromInputs();

  togglePrefixes(); // Initialize prefix state
  updatePreview();
  updateColorIndicators(); // Initialize color indicators
  bindEvents();
  applySharedSettings();
  window.addEventListener("hashchange", applySharedSettings);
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
      if (element.tagName === "TEXTAREA" || (element.tagName === "INPUT" && element.type !== "button")) {
        element.placeholder = t[key];
      } else if (key === "placeholder_reference_title") {
        // Special handling for elements that contain HTML (like icons)
        element.innerHTML = t[key];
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

  // Texts that are not set through data-i18n
  const shareButton = document.querySelector(".share-btn");
  if (shareButton) shareButton.title = t.share_layout_help;
  if (templateSelector && templateManagerInstance) {
    const selected = templateSelector.value;
    populateTemplateSelector();
    templateSelector.value = selected;
  }

  // Update layout indicator with new language
  updateLayoutIndicator();
  updateThemeButton();
}

// Theme functions
const darkSystemQuery = window.matchMedia("(prefers-color-scheme: dark)");

function initializeTheme() {
  applyTheme();
  darkSystemQuery.addEventListener("change", applyTheme);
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
  const isDark = currentTheme === "dark" || (currentTheme !== "light" && darkSystemQuery.matches);
  body.classList.toggle("light-theme", !isDark);
  body.classList.toggle("dark-theme", isDark);

  updateThemeButton();
}

function updateThemeButton() {
  const themeBtn = document.querySelector(".theme-btn");
  const t = translations[currentLanguage];
  const theme = currentTheme === "light" || currentTheme === "dark" ? currentTheme : "system";
  const label = `${t.theme_label}: ${t[`theme_${theme}`]}`;

  themeBtn.textContent = { light: "☀️", dark: "🌙", system: "💻" }[theme];
  themeBtn.title = label;
  themeBtn.setAttribute("aria-label", label);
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

  // Colors from the logo: from its URL, or from a file that stays in the browser
  document.getElementById("logoColorsBtn").addEventListener("click", colorsFromLogoUrl);
  document.getElementById("logoColorFileBtn").addEventListener("click", () => {
    document.getElementById("logoColorFile").click();
  });
  document.getElementById("logoColorFile").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => colorsFromImage(reader.result);
    reader.readAsDataURL(file);
    event.target.value = ""; // So the same file can be chosen again
  });

  // Color sets
  document.querySelectorAll("[data-preset]").forEach(button => {
    button.addEventListener("click", () => selectColors(button.dataset.preset, darkSignature));
  });
  document.querySelectorAll("[data-variant]").forEach(button => {
    button.addEventListener("click", () => selectColors(currentPreset, button.dataset.variant === "dark"));
  });

  document.querySelector(".collapsible-header").addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      togglePlaceholderReference();
    }
  });

  // Layout selection
  layoutOptions.forEach(option => {
    option.addEventListener("click", function () {
      currentLayout = this.dataset.layout;
      markActiveLayout();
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

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, char => entities[char]);
}

// Copy of the config in which all typed values are safe to put into HTML
function escapeConfig(config) {
  const escapeStrings = object =>
    Object.fromEntries(
      Object.entries(object).map(([key, value]) => [key, typeof value === "string" ? escapeHtml(value) : value])
    );

  return {
    ...config,
    personal: escapeStrings(config.personal),
    design: { ...config.design, logoUrl: escapeHtml(config.design.logoUrl) },
    prefixes: escapeStrings(config.prefixes),
    disclaimers: config.disclaimers.map(escapeStrings)
  };
}

// Custom templates may come from a file, so remove anything that could run code. Also drops images without a source.
function sanitizeHtml(html) {
  const template = document.createElement("template"); // Inert: nothing in it runs or loads
  template.innerHTML = html;

  template.content
    .querySelectorAll("script, iframe, frame, object, embed, base, meta, link, form, svg, math")
    .forEach(element => element.remove());

  template.content.querySelectorAll("*").forEach(element => {
    Array.from(element.attributes).forEach(({ name, value }) => {
      const compact = value.replace(/[\u0000-\u0020]/g, "").toLowerCase();
      if (name.startsWith("on") || compact.startsWith("javascript:") || compact.startsWith("vbscript:")) {
        element.removeAttribute(name);
      }
    });
  });

  template.content.querySelectorAll("img").forEach(img => {
    if (img.getAttribute("src")) return;
    const cell = img.parentElement;
    img.remove();
    if (cell && cell.tagName === "TD" && !cell.children.length && !cell.textContent.trim()) cell.remove();
  });

  return template.innerHTML;
}

// Format HTML with proper indentation (2 spaces)
// Lines are only broken around block elements, where whitespace doesn't show. Inline content stays as it is.
function formatHtml(html) {
  const blockTag =
    /(<!--[\s\S]*?-->|<\/?(?:table|thead|tbody|tfoot|tr|td|th|div|p|h[1-6]|ul|ol|li)\b(?:[^>"']|"[^"]*"|'[^']*')*>)/i;
  const lines = [];
  let indent = 0;

  html.split(new RegExp(blockTag, "gi")).forEach(part => {
    const line = part.trim();
    if (!line) return;

    if (line.startsWith("</")) indent = Math.max(0, indent - 2);
    lines.push(" ".repeat(indent) + line);
    if (blockTag.test(line) && !line.startsWith("</") && !line.startsWith("<!--") && !line.endsWith("/>")) {
      indent += 2;
    }
  });

  return lines.join("\n");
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

let signatureSource = ""; // The HTML as generated, used for copying

function updatePreview() {
  // Update configuration from inputs
  signatureConfig.updateFromInputs();
  const config = escapeConfig(signatureConfig);

  let signatureHtml = "";

  // Check if custom layout is enabled
  if (signatureConfig.customLayout.enabled && signatureConfig.customLayout.template) {
    signatureHtml = sanitizeHtml(generateCustomSignature(config));
  } else {
    // Generate email-client compatible table-based HTML
    switch (signatureConfig.layout) {
      case "classic":
        signatureHtml = generateClassicSignature(config);
        break;
      case "modern":
        signatureHtml = generateModernSignature(config);
        break;
      case "minimal":
        signatureHtml = generateMinimalSignature(config);
        break;
      case "card":
        signatureHtml = generateCardSignature(config);
        break;
    }
  }

  // Update preview
  const { backgroundColor, textColor } = config.design;
  if (backgroundColor && signatureHtml) {
    signatureHtml = `<table cellpadding="0" cellspacing="0" border="0" bgcolor="${backgroundColor}" style="border-collapse: collapse; background-color: ${backgroundColor}; color: ${textColor};">
    <tr>
        <td style="padding: 16px;">${signatureHtml}</td>
    </tr>
</table>`;
  }

  updateColorControls();
  signatureSource = signatureHtml;
  previewContainer.innerHTML = signatureHtml;
  updateDarkPreview(signatureHtml);

  // Update code display with formatted HTML
  const htmlCodeDisplay = document.getElementById("htmlCodeDisplay");
  const formattedHtml = formatHtml(signatureHtml);
  htmlCodeDisplay.textContent = formattedHtml;

  // Update layout indicator
  updateLayoutIndicator();
}

function markActiveLayout() {
  document.querySelectorAll(".layout-option").forEach(option => {
    const active = option.dataset.layout === currentLayout;
    option.classList.toggle("active", active);
    option.setAttribute("aria-pressed", String(active));
  });
}

// On narrow screens either the form or the preview is shown
function showView(view) {
  document.body.classList.toggle("show-preview", view === "preview");
  document.querySelectorAll("[data-view]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
  window.scrollTo(0, 0);
}

// Approximates what mail clients with dark mode do: dark text gets light, light surfaces get dark, images stay.
// Only the preview is changed, never the copied HTML.
function updateDarkPreview(html) {
  const preview = document.getElementById("signaturePreviewDark");
  preview.innerHTML = html;

  // Read all colors before changing any, so that inherited colors are not adjusted twice
  const changes = [];
  preview.querySelectorAll("*").forEach(element => {
    const style = getComputedStyle(element);

    // Gradients stay as they are, and so does the text on them
    let onGradient = false;
    for (let node = element; node && node !== preview; node = node.parentElement) {
      onGradient = onGradient || getComputedStyle(node).backgroundImage !== "none";
    }
    if (!onGradient) {
      changes.push([element, "color", adjustLightness(style.color, l => (l < 0.6 ? Math.max(1 - l, 0.65) : l))]);
    }

    const darkenLight = l => (l > 0.75 ? Math.max(1 - l, 0.12) : l);
    changes.push([element, "background-color", adjustLightness(style.backgroundColor, darkenLight)]);
    ["top", "right", "bottom", "left"].forEach(side => {
      if (parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0) {
        const color = style.getPropertyValue(`border-${side}-color`);
        changes.push([element, `border-${side}-color`, adjustLightness(color, darkenLight)]);
      }
    });
  });

  changes.forEach(([element, property, value]) => {
    if (value) element.style.setProperty(property, value, "important");
  });
}

// Returns the rgb() color with its HSL lightness changed, or nothing if it stays the same or is transparent
function adjustLightness(color, change) {
  const [r, g, b, alpha = 1] = (color.match(/[\d.]+/g) || []).map(Number);
  if (b === undefined || alpha === 0) return "";

  const [red, green, blue] = [r / 255, g / 255, b / 255];
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  const lightness = (max + min) / 2;
  const newLightness = change(lightness);
  if (newLightness === lightness) return "";

  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (delta !== 0) {
    if (max === red) hue = ((green - blue) / delta + 6) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
  }
  return `hsl(${Math.round(hue * 60)} ${Math.round(saturation * 100)}% ${Math.round(newLightness * 100)}% / ${alpha})`;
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
  }">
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

  // Set as a property, so quotes in the text can't break the markup
  textInput.value = text;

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
                        ${personal.name ? `<div style="color: ${design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.primaryFont};">${personal.name}</div>` : ""}
                        ${personal.title ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${design.secondaryFont};">${personal.title}</div>` : ""}
                        ${companyLine}
                        ${contactInfo || disclaimersHtml ? `<div style="border-top: 1px solid ${design.lineColor}; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>` : ""}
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
            ${personal.name ? `<div style="color: ${design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.primaryFont};">${personal.name}</div>` : ""}
            ${personal.title ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${design.secondaryFont};">${personal.title}</div>` : ""}
            ${companyLine}
            ${contactInfo || disclaimersHtml ? `<div style="border-top: 1px solid ${design.lineColor}; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>` : ""}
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
  const fill = (placeholder, value) => {
    customHtml = customHtml.replace(placeholder, () => value);
  };

  // Prefix placeholders: empty if prefixes are off or the field is empty
  ["address", "phone", "email", "website"].forEach(field => {
    if (config.prefixes.enabled && personal[field].trim()) {
      fill(new RegExp(`{{${field}Prefix}}`, "g"), config.prefixes[field]);
    } else {
      fill(new RegExp(`{{${field}Prefix}}:?`, "g"), "");
    }
  });

  // Handle address with respect to single-line flag
  const addressLines = personal.address
    .split("\n")
    .map(line => line.trim())
    .filter(line => line);
  const formattedAddress = addressLines.join(personal.addressSingleLine ? ", " : "<br>");

  // Personal information placeholders
  fill(/{{name}}/g, personal.name);
  fill(/{{title}}/g, personal.title);
  fill(/{{company}}/g, personal.company);
  fill(/{{address}}/g, formattedAddress);
  fill(/{{phone}}/g, personal.phone);
  fill(/{{email}}/g, personal.email);
  fill(/{{website}}/g, personal.website);

  // Design placeholders
  fill(/{{logoUrl}}/g, design.logoUrl);
  fill(/{{primaryColor}}/g, design.primaryColor);
  fill(/{{secondaryColor}}/g, design.secondaryColor);
  fill(/{{textColor}}/g, design.textColor);
  fill(/{{backgroundColor}}/g, design.surfaceColor);
  fill(/{{primaryFont}}/g, design.primaryFont);
  fill(/{{secondaryFont}}/g, design.secondaryFont);

  // Contact info block
  fill(/{{contactInfo}}/g, contactInfo);

  // Disclaimers block
  fill(/{{disclaimers}}/g, disclaimersHtml);

  // Company line (conditional)
  const companyLine =
    personal.company && personal.company.trim()
      ? `<div style="color: ${design.secondaryColor}; font-size: 14px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${design.secondaryFont};">${personal.company}</div>`
      : "";
  fill(/{{companyLine}}/g, companyLine);

  // Logo section (conditional)
  const logoSection = design.logoEnabled
    ? `<img src="${design.logoUrl}" alt="Logo" style="height: 45px; width: auto; border-radius: 6px; margin-right: 15px;" />`
    : "";
  fill(/{{logoSection}}/g, logoSection);

  // Logo section for creative template (smaller, rounded)
  const creativeLogoSection = design.logoEnabled
    ? `<img src="${design.logoUrl}" alt="Logo" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover; margin-right: 15px;">`
    : "";
  fill(/{{creativeLogo}}/g, creativeLogoSection);

  // Logo column for table layouts (conditional)
  const logoColumn = design.logoEnabled
    ? `<td style="padding: 0; vertical-align: top; border-right: 3px solid ${design.primaryColor}; padding-right: 15px;">
            <img src="${design.logoUrl}" alt="Logo" style="width: 80px; height: auto; display: block;">
        </td>`
    : "";
  fill(/{{logoColumn}}/g, logoColumn);

  // Text padding for layouts with/without logo
  const textPadding = design.logoEnabled ? "padding: 0 0 0 15px;" : "padding: 0;";
  fill(/{{textPadding}}/g, textPadding);

  // Company badge (show company name only if company is set)
  const companyBadge = personal.company && personal.company.trim() ? personal.company : "";
  fill(/{{companyBadge}}/g, companyBadge);

  // Company badge section (conditional display)
  const companyBadgeSection =
    personal.company && personal.company.trim()
      ? `<div style="background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 15px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">${personal.company}</div>`
      : "";
  fill(/{{companyBadgeSection}}/g, companyBadgeSection);

  // Website URL for links (ensure it has protocol)
  const websiteUrl =
    personal.website && personal.website.trim()
      ? personal.website.startsWith("http")
        ? personal.website
        : `https://${personal.website}`
      : "";
  fill(/{{websiteUrl}}/g, websiteUrl);

  // Connect section (conditional display if website exists)
  const connectSection =
    personal.website && personal.website.trim()
      ? `<div style="margin: 16px 0; text-align: center;">
      <a href="${websiteUrl}" target="_blank" style="text-decoration: none;">
        <div style="display: inline-block; padding: 8px 16px; background: linear-gradient(45deg, ${design.primaryColor}, ${design.secondaryColor}); border-radius: 20px; color: ${design.surfaceColor}; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
          Connect with Us
        </div>
      </a>
    </div>`
      : "";
  fill(/{{connectSection}}/g, connectSection);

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
            ${config.personal.name ? `<div style="color: ${config.design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.primaryFont};">${config.personal.name}</div>` : ""}
            ${config.personal.title ? `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${config.design.secondaryFont};">${config.personal.title}</div>` : ""}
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

  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; color: #000000 !important; border: 1px solid ${config.design.lineColor}; border-radius: 8px; background-color: ${config.design.backgroundColor || "#fafafa"}; padding: 20px; max-width: 500px; margin: 15px;">
    <tr>
        ${logoColumn}
        <td style="padding: ${contentPadding}; vertical-align: top;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                <tr>
                    <td style="padding: 0;">
                        ${config.personal.name ? `<div style="color: ${config.design.primaryColor}; font-size: 18px; font-weight: bold; line-height: 1.2; margin: 0 0 5px 0; font-family: ${config.design.primaryFont};">${config.personal.name}</div>` : ""}
                        ${config.personal.title ? `<div style="color: ${config.design.secondaryColor}; font-size: 14px; font-weight: 500; line-height: 1.2; margin: 0 0 8px 0; font-family: ${config.design.secondaryFont};">${config.personal.title}</div>` : ""}
                        ${companyLine}
                        ${contactInfo || disclaimersHtml ? `<div style="border-top: 1px solid ${config.design.lineColor}; margin: 8px 0; font-size: 0; line-height: 0; height: 1px;"></div>` : ""}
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
    const htmlToCopy = signatureSource;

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

// Collect all current inputs for saving
function collectSettings() {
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

  return {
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
    templateId: templateManagerInstance?.getCurrentTemplate()?.id || savedTemplateId,
    colorPreset: currentPreset,
    darkSignature: darkSignature,
    usePrefixes: usePrefixesInput.checked,
    logoEnabled: logoEnabledInput.checked,
    addressPrefix: addressPrefixInput.value,
    phonePrefix: phonePrefixInput.value,
    emailPrefix: emailPrefixInput.value,
    websitePrefix: websitePrefixInput.value,
    disclaimers: disclaimers,
    language: currentLanguage,
    theme: currentTheme,
    customTemplate: customTemplateInput ? customTemplateInput.value : ""
  };
}

// Auto-save settings (debounced)
let saveTimeout;
function autoSaveSettings() {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(storeSettings, 1000);
}

function storeSettings() {
  saveTimeout = undefined;
  localStorage.setItem("emailSignatureSettings", JSON.stringify(collectSettings()));
}

// Don't lose the last change when the page is closed right after it
window.addEventListener("pagehide", () => {
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    storeSettings();
  }
});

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
    savedTemplateId = settings.templateId || "";
    currentPreset = Object.hasOwn(colorPresets, settings.colorPreset) ? settings.colorPreset : "blue";
    darkSignature = settings.darkSignature === true;

    const savedColors = [settings.primaryColor, settings.secondaryColor, settings.textColor];
    const keepDefaults = savedColors.every((color, index) => !color || color === oldDefaultColors[index]);
    const colors = keepDefaults
      ? presetColors()
      : { primary: savedColors[0], secondary: savedColors[1], text: savedColors[2] };
    primaryColorInput.value = colors.primary || presetColors().primary;
    secondaryColorInput.value = colors.secondary || presetColors().secondary;
    textColorInput.value = colors.text || presetColors().text;

    // Set logo after primary color to ensure dynamic placeholder
    const defaultLogoUrl = generatePlaceholderLogoUrl(
      primaryColorInput.value,
      signatureBackground() || "#ffffff",
      nameInput.value
    );
    // Earlier versions saved the generated placeholder as if it were an own logo
    logoInput.value = isDefaultLogoUrl(settings.logoUrl) ? "" : settings.logoUrl || "";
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

    // Load custom template content for every layout, otherwise the next auto-save would clear it
    if (settings.customTemplate && customTemplateInput) {
      customTemplateInput.value = settings.customTemplate;
      signatureConfig.customLayout.template = settings.customTemplate;
    }

    if (settings.layout) {
      currentLayout = settings.layout;
      signatureConfig.layout = settings.layout;

      markActiveLayout();

      // If custom layout is selected, show the custom template section
      if (currentLayout === "custom") {
        toggleCustomLayoutSection();
      }
    }

    // Load language and theme, unless their own (more recent) entries exist
    if (settings.language && !localStorage.getItem("emailSignatureLanguage")) {
      currentLanguage = settings.language;
      localStorage.setItem("emailSignatureLanguage", currentLanguage);
    }

    if (settings.theme && !localStorage.getItem("emailSignatureTheme")) {
      currentTheme = settings.theme;
      localStorage.setItem("emailSignatureTheme", currentTheme);
    }
  } catch (e) {
    console.error("Error loading settings:", e);
  }
}

// Restore the default value a field has in the HTML
function restoreFieldDefault(field) {
  if (field.type === "checkbox") {
    field.checked = field.defaultChecked;
  } else if (field.tagName === "SELECT") {
    field.selectedIndex = Math.max(
      0,
      Array.from(field.options).findIndex(option => option.defaultSelected)
    );
  } else {
    field.value = field.defaultValue;
  }
}

// Reset form to the state of a first visit (language, theme and own templates are kept)
function resetForm() {
  const t = translations[currentLanguage];
  if (!confirm(t.reset_confirm)) return;

  // A pending auto-save must not store the settings again
  clearTimeout(saveTimeout);
  saveTimeout = undefined;

  [
    nameInput,
    titleInput,
    companyInput,
    addressInput,
    addressSingleLineInput,
    phoneInput,
    emailInput,
    websiteInput,
    logoInput,
    logoEnabledInput,
    primaryColorInput,
    secondaryColorInput,
    textColorInput,
    primaryFontInput,
    secondaryFontInput,
    usePrefixesInput,
    addressPrefixInput,
    phonePrefixInput,
    emailPrefixInput,
    websitePrefixInput
  ].forEach(restoreFieldDefault);

  disclaimersContainer.innerHTML = "";
  clearTemplateSelection();
  currentPreset = "blue";
  darkSignature = false;

  currentLayout = "classic";
  signatureConfig.layout = currentLayout;
  markActiveLayout();
  toggleCustomLayoutSection();

  localStorage.removeItem("emailSignatureSettings");

  updateLogoPlaceholder(); // Also fills the emptied logo URL
  updateColorIndicators();
  togglePrefixes(); // Also updates the preview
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

  // Add null check for customLayoutSection
  if (!customLayoutSection) {
    console.warn("customLayoutSection element not found");
    return;
  }

  customLayoutSection.style.display = isCustomLayout ? "block" : "none";

  if (isCustomLayout) {
    signatureConfig.customLayout.enabled = true;
    if (customTemplateInput && customTemplateInput.value) {
      signatureConfig.customLayout.template = customTemplateInput.value;
    }
  } else {
    signatureConfig.customLayout.enabled = false;
  }
} // Legacy method for backwards compatibility - now redirects to template manager
function loadTemplateExample(type) {
  // Check if template manager is available
  if (templateManagerInstance) {
    // Try to find corresponding template in template manager
    const templates = templateManagerInstance.getAllTemplates();
    let targetTemplate = null;

    switch (type) {
      case "simple":
        targetTemplate = templates.find(t => t.name.toLowerCase().includes("simple"));
        break;
      case "corporate":
        targetTemplate = templates.find(t => t.name.toLowerCase().includes("corporate"));
        break;
      case "creative":
        targetTemplate = templates.find(t => t.name.toLowerCase().includes("creative"));
        break;
      case "maximum":
      case "showcase":
        targetTemplate = templates.find(
          t => t.name.toLowerCase().includes("maximum") || t.name.toLowerCase().includes("showcase")
        );
        break;
    }

    if (targetTemplate) {
      loadTemplate(targetTemplate.id);
      return;
    }
  }

  // Fallback for direct template loading if template manager not available
  loadTemplateExampleFallback(type);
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
function generatePlaceholderLogoUrl(primaryColor = colorPresets.blue.light.primary, letterColor = "#ffffff", name = "") {
  // Remove the # from colors if present
  const cleanPrimaryColor = primaryColor.replace("#", "");
  const cleanLetterColor = letterColor.replace("#", "");

  // Generate initials from name
  const logoText = generateInitials(name);

  return `https://placehold.co/120x60/${cleanPrimaryColor}/${cleanLetterColor}.png?text=${encodeURIComponent(logoText)}`;
}

// A placeholder logo URL generated by this tool (now or by earlier versions)
function isDefaultLogoUrl(url) {
  return /^https:\/\/placehold\.co\/120x60\/[0-9a-f]{6}\/[0-9a-f]{6}(\.png)?\?text=/i.test(url || "");
}

// Update logo placeholder when colors or name changes
function updateLogoPlaceholder() {
  logoInput.placeholder = generatePlaceholderLogoUrl(
    primaryColorInput.value,
    signatureBackground() || "#ffffff",
    nameInput.value
  );
  updatePreview();
}

// Template Manager Integration
let templateManagerInstance;
let currentTemplateInfo, templateSelector, templateUpload;

// Initialize template manager
async function initializeTemplateManager() {
  try {
    templateManagerInstance = window.templateManager;

    // Check if template manager exists
    if (!templateManagerInstance) {
      console.warn("Template manager not found, skipping template features");
      return;
    }

    await templateManagerInstance.initialize();

    // Get template management elements
    currentTemplateInfo = document.getElementById("currentTemplateInfo");
    templateSelector = document.getElementById("templateSelector");
    templateUpload = document.getElementById("templateUpload");

    // Only proceed if elements exist
    if (templateSelector) {
      populateTemplateSelector();
    }

    populateTemplateExamples();
    bindTemplateManagerEvents();
    restoreTemplateSelection();

    console.log("Template Manager initialized successfully");
  } catch (error) {
    console.error("Failed to initialize Template Manager:", error);
    // Continue without template features
    hideTemplateManagement();
  }
}

// Hide template management UI if initialization fails
function hideTemplateManagement() {
  const templateMgmt = document.querySelector(".template-management");
  const currentInfo = document.getElementById("currentTemplateInfo");

  if (templateMgmt) templateMgmt.style.display = "none";
  if (currentInfo) currentInfo.style.display = "none";
}

// Select the saved template again, without replacing the (possibly edited) editor content
function restoreTemplateSelection() {
  const template = templateManagerInstance.setCurrentTemplate(savedTemplateId);
  if (!template) return;
  templateSelector.value = template.id;
  updateCurrentTemplateInfo(template);
}

// Populate template selector dropdown
function populateTemplateSelector() {
  if (!templateSelector || !templateManagerInstance) {
    console.warn("Template selector or manager not available");
    return;
  }

  try {
    const templates = templateManagerInstance.getAllTemplates();
    const t = translations[currentLanguage];

    // Clear existing options except placeholder
    templateSelector.innerHTML = `<option value="" data-i18n="template_select_placeholder">${
      t.template_select_placeholder || "Choose a template..."
    }</option>`;

    // Group templates by category
    const categories = {
      "built-in": [],
      custom: [],
      uploaded: []
    };

    templates.forEach(template => {
      const category =
        template.source === "built-in" ? "built-in" : template.source === "localStorage" ? "custom" : "uploaded";
      categories[category].push(template);
    });

    // Add templates to selector
    Object.keys(categories).forEach(category => {
      if (categories[category].length > 0) {
        const optgroup = document.createElement("optgroup");
        optgroup.label = t[`template_group_${category.replace("-", "_")}`];

        categories[category].forEach(template => {
          const option = document.createElement("option");
          option.value = template.id;
          option.textContent = `${template.name}${template.version ? ` (v${template.version})` : ""}`;
          optgroup.appendChild(option);
        });

        templateSelector.appendChild(optgroup);
      }
    });
  } catch (error) {
    console.error("Error populating template selector:", error);
  }
}

// Populate template examples dynamically
function populateTemplateExamples() {
  const container = document.getElementById("templateExamplesContainer");
  if (!container) {
    console.warn("Template examples container not found");
    return;
  }

  try {
    if (!templateManagerInstance) {
      // Fallback to hardcoded buttons if template manager not available
      container.innerHTML = `
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('simple')">Simple Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('corporate')">Corporate Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('creative')">Creative Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('maximum')">Maximum Showcase</button>
      `;
      return;
    }

    // Get all built-in templates (those from files, not custom/uploaded ones)
    const allTemplates = templateManagerInstance.getAllTemplates();
    const builtInTemplates = allTemplates.filter(template => template.source === "built-in");

    container.innerHTML = "";

    if (builtInTemplates.length === 0) {
      // Fallback if no templates loaded
      container.innerHTML = `
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('simple')">Simple Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('corporate')">Corporate Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('creative')">Creative Template</button>
        <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('maximum')">Maximum Showcase</button>
      `;
      return;
    }

    builtInTemplates.forEach(template => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-secondary template-example-btn";
      button.textContent = template.name;
      button.onclick = () => loadTemplate(template.id);
      container.appendChild(button);
    });
  } catch (error) {
    console.error("Error populating template examples:", error);
    // Fallback to hardcoded buttons
    container.innerHTML = `
      <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('simple')">Simple Template</button>
      <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('corporate')">Corporate Template</button>
      <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('creative')">Creative Template</button>
      <button type="button" class="btn-secondary template-example-btn" onclick="loadTemplateExample('maximum')">Maximum Showcase</button>
    `;
  }
}

// Bind template manager events
function bindTemplateManagerEvents() {
  if (templateSelector) {
    templateSelector.addEventListener("change", function () {
      if (this.value) {
        loadTemplate(this.value);
      }
    });
  }

  if (templateUpload) {
    templateUpload.addEventListener("change", handleTemplateUpload);
  }
}

// Handle template file upload
function handleTemplateUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const templateData = JSON.parse(e.target.result);
      const template = templateManagerInstance.addUploadedTemplate(templateData, file.name);

      // Update UI
      populateTemplateSelector();
      loadTemplate(template.id);

      showMessage(translations[currentLanguage].template_loaded || "Template Loaded!");
    } catch (error) {
      console.error("Failed to upload template:", error);
      showMessage(translations[currentLanguage].template_upload_error || "Failed to upload template", "error");
    }
  };
  reader.readAsText(file);
}

// Load template by ID
function loadTemplate(templateId) {
  const template = templateManagerInstance.getTemplate(templateId);
  if (!template) return;

  // Set current template
  templateManagerInstance.setCurrentTemplate(templateId);

  // Switch to custom layout mode
  currentLayout = "custom";
  signatureConfig.layout = "custom";
  signatureConfig.customLayout.enabled = true;

  // Update layout selection UI
  markActiveLayout();

  // Show custom layout section
  toggleCustomLayoutSection();

  // Update textarea
  const customTemplateInput = document.getElementById("customTemplate");
  if (customTemplateInput) {
    customTemplateInput.value = template.content;
    signatureConfig.customLayout.template = template.content;
  }

  // Update current template info display
  updateCurrentTemplateInfo(template);

  // Sync the template selector dropdown to show the loaded template
  if (templateSelector) {
    templateSelector.value = templateId;
  }

  // Update preview
  updatePreview();

  autoSaveSettings();
  showMessage(translations[currentLanguage].template_loaded || "Template Loaded!");
}

// Update current template info display
function updateCurrentTemplateInfo(template) {
  if (!currentTemplateInfo) return;

  const nameElement = document.getElementById("currentTemplateName");
  const sourceElement = document.getElementById("currentTemplateSource");
  const descElement = document.getElementById("currentTemplateDescription");
  const tagsElement = document.getElementById("currentTemplateTags");

  if (nameElement) nameElement.textContent = template.name;
  if (sourceElement) {
    sourceElement.textContent = template.source;
    sourceElement.className = `template-source source-${template.source}`;
  }
  if (descElement) descElement.textContent = template.description;
  if (tagsElement && template.tags && template.tags.length > 0) {
    tagsElement.replaceChildren(
      ...template.tags.map(tag => {
        const element = document.createElement("span");
        element.className = "template-tag";
        element.textContent = tag;
        return element;
      })
    );
    tagsElement.style.display = "block";
  } else if (tagsElement) {
    tagsElement.style.display = "none";
  }

  currentTemplateInfo.style.display = "block";
}

// Save current template content
function saveCurrentTemplate() {
  const customTemplateInput = document.getElementById("customTemplate");
  if (!customTemplateInput || !customTemplateInput.value.trim()) {
    showMessage(translations[currentLanguage].template_empty, "error");
    return;
  }

  const templateName = prompt(translations[currentLanguage].template_name_prompt);
  if (!templateName) return;

  try {
    const template = templateManagerInstance.createTemplateFromInput(templateName, customTemplateInput.value, {
      description: "User created template",
      tags: ["custom", "user"]
    });

    populateTemplateSelector();
    templateManagerInstance.setCurrentTemplate(template.id);
    updateCurrentTemplateInfo(template);
    templateSelector.value = template.id;
    autoSaveSettings();

    showMessage(translations[currentLanguage].template_saved || "Template Saved!");
  } catch (error) {
    console.error("Failed to save template:", error);
    showMessage(translations[currentLanguage].template_save_error, "error");
  }
}

// Export current template
function exportCurrentTemplate() {
  const current = templateManagerInstance.getCurrentTemplate();
  if (!current) {
    showMessage(translations[currentLanguage].template_none_selected, "error");
    return;
  }

  const exportData = templateManagerInstance.exportTemplate(current.id);
  if (exportData) {
    const blob = new Blob([exportData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${current.name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}-template.json`;
    a.click();
    URL.revokeObjectURL(url);

    showMessage(translations[currentLanguage].template_exported || "Template Exported!");
  }
}

// Empty the template editor and deselect the loaded template
function clearTemplateSelection() {
  if (customTemplateInput) customTemplateInput.value = "";
  signatureConfig.customLayout.template = "";

  if (templateManagerInstance) templateManagerInstance.currentTemplate = null;
  savedTemplateId = "";
  if (templateSelector) templateSelector.value = "";
  if (currentTemplateInfo) currentTemplateInfo.style.display = "none";
}

// Clear current template
function clearCurrentTemplate() {
  clearTemplateSelection();
  updatePreview();
  autoSaveSettings();
  showMessage(translations[currentLanguage].template_cleared || "Template Cleared!");
}

// Show message to user
function showMessage(message, type = "success") {
  // Simple message display - could be enhanced with a toast system
  const duration = type === "error" ? 5000 : 3000;

  // For now, use alert - in production you'd want a proper toast/notification system
  if (type === "error") {
    console.error(message);
  } else {
    console.log(message);
  }

  // You could replace this with a proper notification system
  const existingMsg = document.querySelector(".temp-message");
  if (existingMsg) existingMsg.remove();

  const msgDiv = document.createElement("div");
  msgDiv.className = `temp-message ${type}`;
  msgDiv.textContent = message;
  msgDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === "error" ? "#c0392b" : "#1e7e46"};
    color: white;
    padding: 10px 15px;
    border-radius: 6px;
    z-index: 10000;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;

  document.body.appendChild(msgDiv);
  setTimeout(() => msgDiv.remove(), duration);
}

// Fallback for original template loading (keeping compatibility)
function loadTemplateExampleFallback(type) {
  // Original template loading logic as fallback
  let template = "";

  switch (type) {
    case "simple":
      template = `<div style="font-family: {{primaryFont}}; line-height: 1.4;">
  <div style="color: {{primaryColor}}; font-size: 18px; font-weight: bold; margin-bottom: 5px;">{{name}}</div>
  <div style="color: {{secondaryColor}}; font-size: 14px; margin-bottom: 10px;">{{title}}</div>
  <div style="margin-bottom: 10px;">{{contactInfo}}</div>
  <img src="{{logoUrl}}" alt="Logo" style="width: 80px; height: auto; margin-top: 10px;">
</div>`;
      break;
    // ... other cases would go here
  }

  if (template && customTemplateInput) {
    customTemplateInput.value = template;
    updatePreview();
  }
}

// Toggle placeholder reference visibility with improved animation
function togglePlaceholderReference() {
  const grid = document.getElementById("placeholderGrid");
  const header = document.querySelector(".collapsible-header");
  let icon = header ? header.querySelector(".collapse-icon") : null;

  if (!grid) {
    console.error("Placeholder grid element not found - ID: placeholderGrid");
    return;
  }

  // If icon is missing, create it
  if (!icon && header) {
    const currentText = header.textContent.trim();
    const textWithoutIcon = currentText.replace(/^[▶▼]\s*/, "");
    header.innerHTML = `<span class="collapse-icon">▶</span> ${textWithoutIcon}`;
    icon = header.querySelector(".collapse-icon");
  }

  const isVisible = grid.style.display !== "none" && grid.style.display !== "";

  if (isVisible) {
    // Collapse
    grid.style.display = "none";
    if (icon) {
      icon.textContent = "▶";
      icon.style.transform = "rotate(0deg)";
    }
  } else {
    // Expand
    grid.style.display = "grid";
    if (icon) {
      icon.textContent = "▼";
      icon.style.transform = "rotate(90deg)";
    }
  }

  // Save state to localStorage
  localStorage.setItem("placeholderGridExpanded", !isVisible);
}

// Initialize placeholder grid state from localStorage
function initializePlaceholderGrid() {
  const grid = document.getElementById("placeholderGrid");
  const header = document.querySelector(".collapsible-header");
  let icon = header ? header.querySelector(".collapse-icon") : null;

  // Ensure icon exists
  if (header && !icon) {
    const currentText = header.textContent.trim();
    const textWithoutIcon = currentText.replace(/^[▶▼]\s*/, "");
    header.innerHTML = `<span class="collapse-icon">▶</span> ${textWithoutIcon}`;
    icon = header.querySelector(".collapse-icon");
  }

  if (grid && icon) {
    // Default to collapsed unless user previously expanded it
    const isExpanded = localStorage.getItem("placeholderGridExpanded") === "true";

    if (isExpanded) {
      grid.style.display = "grid";
      if (icon) {
        icon.textContent = "▼";
        icon.style.transform = "rotate(90deg)";
      }
    } else {
      grid.style.display = "none";
      if (icon) {
        icon.textContent = "▶";
        icon.style.transform = "rotate(0deg)";
      }
    }
  } else {
    // Fallback - set default state
    if (grid) {
      grid.style.display = "none";
    }
  }
}

// Global functions for HTML onclick handlers
window.showTab = showTab;
window.togglePrefixes = togglePrefixes;
window.resetForm = resetForm;
window.copySignature = copySignature;
window.switchLanguage = switchLanguage;
window.toggleTheme = toggleTheme;
window.showView = showView;
window.loadTemplateExample = loadTemplateExample;
window.saveCurrentTemplate = saveCurrentTemplate;
window.exportCurrentTemplate = exportCurrentTemplate;
window.clearCurrentTemplate = clearCurrentTemplate;
window.togglePlaceholderReference = togglePlaceholderReference;
