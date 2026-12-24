# 📧 Email Signature Builder

A professional email signature generator with live preview, internationalization, dark mode, and multiple predefined
layouts.

**Live:** <https://barokai.github.io/email-signature-builder/>

## 🚀 Core Features

### 🌍 **Complete Internationalization (i18n)**

- **Dual Language Support**: German (DE) and English (EN)
- **Dynamic Language Switching**: Toggle between languages instantly with persistent preference
- **Complete Localization**: All UI elements, form labels, placeholders, messages, and help text
- **Context-Aware Translations**: Language-specific examples and formatting

### 🌙 **Advanced Dark Mode Support**

- **System Preference Detection**: Automatically adapts to OS theme settings
- **Manual Theme Toggle**: Three-way cycle: System → Dark → Light modes with visual indicators
- **Complete UI Coverage**: All panels, forms, previews, and controls support dark mode
- **Professional Dark Interface**: Carefully designed color scheme for optimal readability
- **Theme Persistence**: Remembers your preference across browser sessions

### 🛠️ **Modern Modular Architecture**

- **Clean File Separation**: HTML structure, CSS styling, and JavaScript logic in separate files
- **Maintainable Codebase**: Well-organized code with clear separation of concerns
- **External Stylesheets**: `styles.css` with comprehensive styling and responsive design
- **External Scripts**: `script.js` with complete application logic and internationalization
- **Version Management**: Semantic versioning with cache busting for styles, scripts and templates (currently v1.8.3)
- **Easy Customization**: Simple to modify, extend, and maintain

## 📧 **Signature Features**

### ✨ **Live Preview System**

- **Real-time Updates**: Instant visual feedback as you type
- **Responsive Design**: Preview adapts to different screen sizes
- **Realistic Rendering**: Accurate representation of final email signature
- **Layout Selection**: Layout chooser positioned above preview for better workflow

### 📝 **Comprehensive Input Fields**

- **Personal Information**:

  - **Full Name**: Primary identifier with customizable font
  - **Title/Position**: Professional designation with secondary font options
  - **Company Name**: Optional company field with conditional display in signatures
  - **Multi-line Address**: Company address with textarea support, prefix options, and single-line toggle

- **Contact Information System**:
  - **📍 Address**: Multi-line company address with textarea support, prefix options (📍, 🏢, Address:, Adresse:,
    Location:, Office:, Büro:, A:, a:), and single-line display option
  - **📞 Phone**: Dedicated field with extensive prefix options including emojis (📞, Tel:, Phone:, t:, p:, m:)
  - **📧 Email**: Separate field with mailto links and diverse prefixes (📧, ✉️, E-Mail:, @:, e:)
  - **🌐 Website**: URL field with automatic link generation and prefixes (🌐, 🔗, Web:, www:, w:)
  - **Emoji Support**: Modern emoji prefixes for enhanced visual appeal in supported email clients
  - **Prefix Toggle System**: Show/hide prefixes while keeping input fields active
  - **Address Display Options**: Choose between multi-line (with `<br>` tags) or single-line (comma-separated) format

### ⚠️ **Dynamic Disclaimer System**

- **Multiple Disclaimers**: Add unlimited disclaimer texts to signature footer
- **Rich Formatting Options**:
  - **Normal Text**: Standard disclaimer text
  - **Bold Text**: Emphasized disclaimers for important notices
  - **Italic Text**: Subtle disclaimers for secondary information
- **Color Customization**: Choose from primary, secondary, or text colors for each disclaimer
- **Dynamic Management**: Add and remove disclaimer fields as needed
- **Legal Compliance**: Perfect for required legal notices, privacy statements, and company disclaimers
- **Responsive Design**: Disclaimer formatting adapts to different screen sizes and email clients

### 🎨 **Advanced Styling Options**

#### **Color System**

- **Primary Color** (Default: #3498db): Name, main accents, borders, and highlights
- **Secondary Color** (Default: #7f8c8d): Title/position, secondary text elements, subtle accents
- **Text Color** (Default: #666666): Contact information, body text, customizable for brand consistency
- **Color Previews**: Visual circles showing selected colors in real-time
- **Three-Column Layout**: Primary, secondary, and text color selectors positioned together for efficient workflow

#### **Typography**

- **Web-Safe Fonts**: 10 carefully selected fonts for maximum email client compatibility
- **Dual Font Control**:
  - **Main Text (Name)**: Arial, Times New Roman, Georgia, Trebuchet MS, Verdana, Courier New, Helvetica, Lucida Sans,
    Tahoma, Palatino
  - **Secondary Text (Title/Contact)**: Separate font selection for professional hierarchy
- **Email Client Tested**: All fonts work reliably across major email platforms

#### **Logo Integration**

- **Absolute URLs Required**: Ensures compatibility across all email clients
- **Placeholder System**: `https://placehold.co/` default for immediate testing
- **Size Recommendations**:
  - Classic/Card: 80x40px - 120x60px (landscape)
  - Modern: 120x60px - 180x90px (landscape)
  - Minimal: 60x60px (square for round display)

## 🖼️ **Professional Layout Options**

### 1. **Classic Layout** 🖼️

- **Structure**: Logo positioned left, text content right
- **Use Case**: Traditional corporate environment, established businesses
- **Features**: Professional standard appearance, excellent readability
- **Best For**: Law firms, accounting, consulting, established corporations

### 2. **Modern Layout** 🎨

- **Structure**: Logo positioned top center, text content below
- **Use Case**: Creative industries, startups, tech companies
- **Features**: Contemporary design, vertical alignment, prominent logo
- **Best For**: Design agencies, marketing firms, tech startups, creative professionals

### 3. **Minimal Layout** ✨

- **Structure**: Colored left border accent, round logo bottom-right
- **Use Case**: Clean, modern professional appearance
- **Features**: Minimalist aesthetic, colored accent border, subtle branding
- **Best For**: Consultants, freelancers, modern service providers

### 4. **Professional Card** 📋

- **Structure**: Card-style with background, border, logo in separate left section
- **Use Case**: Business card replacement, formal communications
- **Features**: Defined boundaries, professional card appearance, structured layout
- **Best For**: Sales representatives, business development, formal corporate communication

### 5. **Custom Layout** 🛠️ (NEW!)

- **Structure**: User-defined HTML templates with dynamic placeholders
- **Use Case**: Brand-specific designs, unique layouts, advanced customization
- **Features**: Complete creative control, template examples, placeholder system
- **Best For**: Companies with specific brand requirements, advanced users, unique designs

#### **Custom Template System**

Create fully customized signature layouts using HTML templates with dynamic placeholders:

#### **Template Management System** 🆕

The application now includes a comprehensive template management system for advanced users:

**Template Manager Features:**

- **Dynamic Template Loading**: Automatic loading of built-in templates from JSON files
- **Template Categories**: Organized templates by type (basic, professional, creative, showcase)
- **File Upload Support**: Upload custom template JSON files for sharing and reuse
- **Template Export**: Export current custom template as downloadable JSON file
- **Template Selector**: Dropdown selector with categorized template options
- **Current Template Info**: Display active template name, source, and description
- **Fallback System**: Graceful fallback to hardcoded templates if template manager unavailable

**Template JSON Structure:**

```json
{
  "name": "Template Name",
  "version": "1.0",
  "description": "Template description",
  "author": "Author Name",
  "category": "professional",
  "tags": ["corporate", "modern"],
  "placeholders": ["name", "title", "company", "contactInfo"],
  "content": "<div>{{name}} - {{title}}</div>"
}
```

**Template Categories:**

- **Built-in**: Core templates included with the application
- **Custom**: User-created templates saved locally
- **Uploaded**: Templates imported from JSON files

**Template Functions:**

- `loadTemplate(templateId)` - Load template by ID
- `saveCurrentTemplate()` - Save current custom template with name
- `exportCurrentTemplate()` - Download current template as JSON
- `clearCurrentTemplate()` - Reset template selector and content

#### **📎 URL Parameters for Direct Linking** 🆕

The application supports URL parameters for direct linking to specific layouts and templates. This feature allows users
to share configurations and bookmark preferred setups.

**See [URL-PARAMETERS.md](URL-PARAMETERS.md) for complete documentation on:**

- Layout parameter usage (`?layout=modern`, `?layout=custom`, etc.)
- Template parameter support (`?template=corporate`, `?template=simple`)
- Share button functionality for generating shareable URLs
- Template ID reference and available built-in templates

#### **Interactive UI Components** 🆕

**Collapsible Placeholders Reference:**

- **Visual Indicator**: Professional button-style header with clear collapse/expand arrows (▶/▼)
- **Hover Effects**: Interactive hover styling with color transitions and elevation
- **State Persistence**: Remembers expanded/collapsed state using localStorage
- **Smooth Animations**: CSS transitions for expanding/collapsing with slide-down effect
- **Enhanced Grid**: Improved placeholder grid with better spacing, hover effects, and visual hierarchy
- **Dark Mode Support**: Full dark mode styling for collapsible components

**Available Placeholders:**

- `{{name}}` - Person's name
- `{{title}}` - Job title
- `{{company}}` - Company name (conditional display)
- `{{address}}` - Address with automatic line breaks (respects single-line setting)
- `{{phone}}`, `{{email}}`, `{{website}}` - Contact information
- `{{addressPrefix}}`, `{{phonePrefix}}`, `{{emailPrefix}}`, `{{websitePrefix}}` - Contact field prefixes
- `{{logoUrl}}` - Logo image URL
- `{{primaryColor}}`, `{{secondaryColor}}`, `{{textColor}}` - Design colors
- `{{primaryFont}}`, `{{secondaryFont}}` - Font families
- `{{contactInfo}}` - Pre-formatted contact information block
- `{{disclaimers}}` - Dynamic disclaimer texts with formatting
- `{{companyLine}}` - Conditional company line (only if company field filled)

**Template Examples Included:**

- **Simple Template**: Clean, minimal design with placeholders
- **Corporate Template**: Professional table-based layout with borders
- **Creative Template**: Modern gradient design with flexbox styling
- **Maximum Showcase Template**: Feature-complete example using all available placeholders

**Example Custom Template:**

```html
<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: {{secondaryFont}};">
  <tr>
    <td style="padding: 0; vertical-align: top; border-right: 3px solid {{primaryColor}}; padding-right: 15px;">
      <img src="{{logoUrl}}" alt="Logo" style="width: 80px; height: auto; display: block;" />
    </td>
    <td style="padding: 0 0 0 15px; vertical-align: top;">
      <div style="color: {{primaryColor}}; font-size: 20px; font-weight: bold;">{{name}}</div>
      <div style="color: {{secondaryColor}}; font-size: 14px;">{{title}}</div>
      {{companyLine}}
      <div style="margin-top: 10px; border-top: 1px solid #ddd; padding-top: 8px;">{{contactInfo}}</div>
    </td>
  </tr>
</table>
```

**Maximum Showcase Template Example:**

This comprehensive template demonstrates all available placeholders and advanced styling possibilities:

```html
<!-- Maximum Feature Showcase Signature Template -->
<div
  style="font-family: {{primaryFont}}; max-width: 600px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border: 2px solid {{primaryColor}}; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);"
>
  <!-- Header Section with Brand Colors -->
  <div
    style="background: linear-gradient(90deg, {{primaryColor}} 0%, {{secondaryColor}} 100%); padding: 16px 20px; border-radius: 10px 10px 0 0; color: white;"
  >
    <table cellpadding="0" cellspacing="0" style="width: 100%;">
      <tr>
        <td style="vertical-align: middle;">
          <!-- Logo with conditional display -->
          {{#if logoUrl}}
          <img
            src="{{logoUrl}}"
            alt="Company Logo"
            style="height: 45px; width: auto; border-radius: 6px; margin-right: 15px;"
          />
          {{/if}}
        </td>
        <td style="text-align: right; vertical-align: middle;">
          <div
            style="background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 15px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;"
          >
            Professional
          </div>
        </td>
      </tr>
    </table>
  </div>

  <!-- Main Content Area -->
  <div style="padding: 20px;">
    <!-- Name and Title with Dynamic Styling -->
    <div style="margin-bottom: 16px;">
      <h2
        style="margin: 0; color: {{textColor}}; font-family: {{primaryFont}}; font-size: 24px; font-weight: 600; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);"
      >
        {{name}}
      </h2>
      <div
        style="color: {{secondaryColor}}; font-family: {{secondaryFont}}; font-size: 16px; font-weight: 500; margin-top: 4px; letter-spacing: 0.5px;"
      >
        {{title}}
      </div>
    </div>

    <!-- Company Information with Conditional Display -->
    {{companyLine}}

    <!-- Enhanced Contact Grid with All Prefix Options -->
    <div
      style="margin: 18px 0; padding: 16px; background: rgba({{primaryColor}}, 0.05); border-radius: 8px; border-left: 4px solid {{primaryColor}};"
    >
      <table cellpadding="0" cellspacing="0" style="width: 100%; font-family: {{secondaryFont}};">
        <!-- Address Row (showcasing single-line vs multi-line) -->
        {{#if address}}
        <tr>
          <td style="padding: 3px 0; vertical-align: top; width: 80px;">
            <span style="color: {{secondaryColor}}; font-weight: 600; font-size: 12px; text-transform: uppercase;">
              {{addressPrefix}}:
            </span>
          </td>
          <td style="padding: 3px 0; color: {{textColor}}; font-size: 14px; line-height: 1.4;">{{address}}</td>
        </tr>
        {{/if}}

        <!-- Phone with Custom Prefix -->
        {{#if phone}}
        <tr>
          <td style="padding: 3px 0; vertical-align: top;">
            <span style="color: {{secondaryColor}}; font-weight: 600; font-size: 12px; text-transform: uppercase;">
              {{phonePrefix}}:
            </span>
          </td>
          <td style="padding: 3px 0;">
            <a
              href="tel:{{phoneRaw}}"
              style="color: {{primaryColor}}; text-decoration: none; font-size: 14px; font-weight: 500;"
            >
              {{phone}}
            </a>
          </td>
        </tr>
        {{/if}}

        <!-- Email with Custom Prefix -->
        {{#if email}}
        <tr>
          <td style="padding: 3px 0; vertical-align: top;">
            <span style="color: {{secondaryColor}}; font-weight: 600; font-size: 12px; text-transform: uppercase;">
              {{emailPrefix}}:
            </span>
          </td>
          <td style="padding: 3px 0;">
            <a
              href="mailto:{{email}}"
              style="color: {{primaryColor}}; text-decoration: none; font-size: 14px; font-weight: 500;"
            >
              {{email}}
            </a>
          </td>
        </tr>
        {{/if}}

        <!-- Website with Custom Prefix -->
        {{#if website}}
        <tr>
          <td style="padding: 3px 0; vertical-align: top;">
            <span style="color: {{secondaryColor}}; font-weight: 600; font-size: 12px; text-transform: uppercase;">
              {{websitePrefix}}:
            </span>
          </td>
          <td style="padding: 3px 0;">
            <a
              href="{{websiteUrl}}"
              style="color: {{primaryColor}}; text-decoration: none; font-size: 14px; font-weight: 500;"
            >
              {{website}}
            </a>
          </td>
        </tr>
        {{/if}}
      </table>
    </div>

    <!-- Pre-formatted Contact Block Alternative -->
    <!-- Uncomment to use the pre-built contact information block instead:
    <div style="margin: 16px 0; padding: 12px; background: #f8f9fa; border-radius: 6px;">
      {{contactInfo}}
    </div>
    -->

    <!-- Social Media Icons Section (placeholder for future extension) -->
    <div style="margin: 16px 0; text-align: center;">
      <div
        style="display: inline-block; padding: 8px 16px; background: linear-gradient(45deg, {{primaryColor}}, {{secondaryColor}}); border-radius: 20px; color: white; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;"
      >
        Connect with Us
      </div>
    </div>
  </div>

  <!-- Footer with Disclaimers -->
  {{#if disclaimers}}
  <div style="background: #f8f9fa; padding: 14px 20px; border-top: 1px solid #dee2e6; border-radius: 0 0 10px 10px;">
    <div style="font-family: {{secondaryFont}}; font-size: 11px; line-height: 1.4; color: #6c757d;">
      {{disclaimers}}
    </div>
  </div>
  {{/if}}

  <!-- Decorative Bottom Accent -->
  <div
    style="height: 4px; background: linear-gradient(90deg, {{primaryColor}} 0%, {{secondaryColor}} 50%, {{primaryColor}} 100%); border-radius: 0 0 10px 10px;"
  ></div>
</div>

<!-- Responsive Media Query for Mobile -->
<style>
  @media only screen and (max-width: 600px) {
    .signature-container {
      margin: 0 !important;
      border-radius: 8px !important;
    }

    .signature-container table {
      font-size: 13px !important;
    }

    .signature-container h2 {
      font-size: 20px !important;
    }
  }
</style>
```

**Template Features Demonstrated:**

- ✅ **All 16 Placeholders Used**: Name, title, company, address (with single-line support), contact fields with custom
  prefixes
- ✅ **Dynamic Color System**: Primary, secondary, and text colors throughout design
- ✅ **Font Integration**: Primary and secondary font families in hierarchy
- ✅ **Conditional Logic**: Company line and logo display only when data provided
- ✅ **Advanced Styling**: Gradients, shadows, borders, responsive design
- ✅ **Email Client Compatibility**: Table-based layout with inline styles
- ✅ **Professional Polish**: Multiple layout sections, spacing, typography
- ✅ **Disclaimer Integration**: Formatted footer section for legal text
- ✅ **Accessibility Features**: Proper alt text, semantic structure, color contrast
- ✅ **Mobile Responsive**: Media queries for smaller screens

## 💻 **Technical Implementation**

### **File Structure**

```text
email-signature-builder/
├── index.html              # Main application with modular structure
├── styles.css              # Complete stylesheet with dark mode support
├── script.js               # Application logic with i18n and functionality
├── template-manager.js     # Template management system and JSON handling
├── version.js              # Version number and build date
├── README.md               # Comprehensive documentation
├── URL-PARAMETERS.md       # URL parameter reference
└── templates/              # Built-in template JSON files
    ├── index.json          # Template directory index
    ├── simple.json         # Simple layout template
    ├── corporate.json      # Corporate layout template
    ├── creative.json       # Creative layout template
    └── maximum-showcase.json # Feature-complete showcase template
```

### **Browser Compatibility**

- **Modern Standards**: ES6+ JavaScript, CSS Grid, Flexbox support required
- **Tested Platforms**: Chrome/Edge, Firefox, Safari (desktop and mobile)
- **Email Client Support**: Gmail, Outlook, Apple Mail, Thunderbird, Yahoo Mail
- **Mobile Responsive**: Touch-friendly interface, responsive layouts

### **Data Management**

- **Local Storage**: All settings and preferences saved locally
- **Auto-Save**: Debounced automatic saving (1-second delay)
- **Manual Controls**: Explicit save/reset functionality
- **No Server Dependency**: Completely client-side application
- **Privacy-First**: No data transmission, all processing local

## 🎯 **Usage Instructions**

### **Quick Start**

1. **Open Application**: Launch `index.html` in any modern browser
2. **Select Language**: Choose German (DE) or English (EN) in header
3. **Choose Theme**: Use system default or toggle Dark/Light mode
4. **Enter Information**:
   - Fill in name and title in Personal Information section
   - Add company address in multi-line field
   - Configure contact details with preferred prefixes
5. **Customize Appearance**:
   - Select layout from four professional options
   - Choose colors using visual color pickers
   - Set fonts for main and secondary text
   - Add logo URL if available
6. **Copy and Use**: Click "📋 Copy Signature" and paste into email client

### **Advanced Configuration**

- **Prefix Customization**: Select appropriate prefixes for each contact method
- **Color Coordination**: Match primary/secondary colors to brand guidelines
- **Font Pairing**: Choose complementary fonts for professional hierarchy
- **Layout Testing**: Try different layouts to find best fit for your use case

## 📋 **Email Client Integration**

### **Copy Process**

1. **HTML Generation**: Signature generated as properly formatted HTML
2. **Copy Function**: One-click copying with fallback for manual selection
3. **Email Client Paste**: Direct paste into signature settings
4. **Format Preservation**: All styling, colors, and links maintained

### **Compatibility Matrix**

- ✅ **Gmail**: Full HTML support, all layouts work perfectly
- ✅ **Outlook (Desktop)**: Complete compatibility, all features supported
- ✅ **Outlook (Web)**: Full HTML rendering, proper link handling
- ✅ **Apple Mail**: Excellent support for all layouts and styling
- ✅ **Thunderbird**: Complete feature support, reliable rendering
- ✅ **Yahoo Mail**: Good compatibility, all layouts supported
- ✅ **Mobile Clients**: Responsive design ensures mobile compatibility

## ⚙️ **Settings & Persistence**

### **Automatic Features**

- **Auto-Save**: Settings automatically saved on change (1-second debounce)
- **Language Persistence**: Language choice remembered across sessions
- **Theme Persistence**: Theme preference (system/dark/light) maintained
- **Input Recovery**: Form values restored on page reload

### **Manual Controls**

- **💾 Save Settings**: Explicit save function for all current inputs
- **🔄 Reset**: Clear all fields, disclaimers and the custom template and return to defaults (language, theme and own
  templates are kept)
- **Import/Export**: Settings stored in browser localStorage

## 🎨 **Customization Guide**

### **Adding New Layouts**

```javascript
// In updatePreview() function, add new case:
case 'newlayout':
    signatureHtml = `
        <div class="layout-newlayout">
            <!-- Custom HTML structure -->
        </div>
    `;
    break;
```

### **Extending Color Options**

```css
/* Add custom color schemes in styles.css */
.custom-colors {
  --primary: #your-color;
  --secondary: #your-secondary;
}
```

### **Adding Form Fields**

```html
<!-- Add new form groups in HTML -->
<div class="form-group">
  <label for="newField" data-i18n="new_field">New Field</label>
  <input type="text" id="newField" data-i18n="new_placeholder" />
</div>
```

## 🔧 **Development Features**

### **Internationalization System**

- **Translation Object**: Centralized translations in `script.js`
- **Dynamic Switching**: Runtime language changes without page reload
- **Data Attributes**: `data-i18n` attributes for automatic translation
- **Placeholder Management**: Dynamic placeholder text updates

### **Theme System**

- **CSS Custom Properties**: Consistent color management
- **System Integration**: Automatic OS theme detection
- **Manual Override**: User preference takes precedence
- **Dark Mode Coverage**: All UI elements properly themed

### **Event Management**

- **Debounced Updates**: Efficient real-time preview updates
- **Event Delegation**: Proper event handling for dynamic elements
- **Form Validation**: Input validation and user feedback
- **Error Handling**: Graceful failure recovery

## 🛡️ **Best Practices**

### **Logo Optimization**

- **File Size**: Keep under 100KB for email compatibility
- **Format**: PNG with transparency or JPG for best support
- **Hosting**: Use reliable, fast hosting with HTTPS
- **Alt Text**: Include meaningful alt attributes for accessibility
- **CDN Usage**: Consider CDN hosting for better performance

### **Professional Design**

- **Consistency**: Maintain brand colors and fonts throughout
- **Hierarchy**: Use primary/secondary colors to create visual hierarchy
- **Readability**: Ensure sufficient contrast for all text elements
- **Testing**: Test signature appearance across multiple email clients
- **Mobile**: Verify mobile rendering in various email apps

### **Content Guidelines**

- **Brevity**: Keep signature concise (4-5 lines maximum)
- **Essential Info**: Include only necessary contact information
- **Professional Tone**: Match signature style to business communication style
- **Legal Compliance**: Consider including required legal disclaimers if needed

## 📈 **Version History**

- **v1.8.3 (Current)**: Updates arrive completely

  - **Cache Busting**: Styles, scripts and built-in templates are loaded with the current version number, so returning
    visitors no longer get a mix of old and new files after a release

- **v1.8.2**: Reset clears everything

  - **Reset**: Also resets company, text color, address options, logo switch, disclaimers, layout and custom template
  - **Clear Template**: The preview no longer keeps showing the removed template
  - **Sample Text**: Address and template sample texts are only hints now and no longer saved as input

- **v1.8.1**: Saved settings are no longer lost

  - **Layout Links**: Opening a link with URL parameters keeps the saved signature and only changes layout and template
  - **Complete Auto-Save**: Auto-save now stores all fields, including company, text color, disclaimers and the custom
    template
  - **Disclaimers**: Text with quotes is restored completely

- **v1.8.0**: Advanced template management system and enhanced UI

  - **Template Management System**: Complete template manager with JSON-based template storage, loading, and file upload
    support
  - **Dynamic Template Loading**: Intelligent template manager integration with fallback to legacy template examples
  - **Template Categories**: Built-in templates organized by categories (basic, professional, creative, showcase)
  - **File Upload Support**: Upload custom template JSON files for advanced template sharing and management
  - **Template Export/Import**: Save and share custom templates with proper JSON export functionality
  - **Collapsible UI Components**: Enhanced "Available Placeholders" section with interactive collapse/expand
    functionality
  - **Visual UI Improvements**: Button-style collapsible headers with professional styling, hover effects, and animation
  - **State Persistence**: Collapsible sections remember expanded/collapsed state across browser sessions
  - **Internationalization Updates**: Template management UI fully translated for German and English languages
  - **Icon Integration**: Improved collapsible sections with proper arrow icons (▶/▼) that survive language changes
  - **Code Cleanup**: Removed duplicate functions, cleaned up debug console.log statements, improved code organization

- **v1.7.2**: Enhanced documentation and maximum showcase template

  - **Maximum Showcase Template**: Comprehensive template example demonstrating all 16 available placeholders and
    advanced styling features
  - **Complete Feature Documentation**: Added detailed template example showcasing gradients, conditional logic,
    responsive design, and professional polish
  - **Template Feature Matrix**: Documented all demonstrated features including color system, font integration,
    conditional display, and email client compatibility
  - **Enhanced Examples**: Expanded template examples section with feature-complete reference implementation

- **v1.7.1**: UI polish and consistency improvements

  - **Perfect Color Indicator Positioning**: Fine-tuned disclaimer color indicators for precise vertical centering (56%
    position)
  - **Global Scrollbar Styling**: Extended custom scrollbar design to all scrollable elements throughout the application
  - **Consistent UI Theme**: All scrollbars now match the light/dark theme styling with proper colors and transitions
  - **Enhanced User Experience**: Improved visual consistency across all interface elements

- **v1.7.0**: Comprehensive feature enhancements and UI improvements
  - **Third Color Picker**: Added dedicated text color customization (replaces hardcoded #666666)
  - **Dynamic Disclaimer System**: Multiple disclaimer fields with rich formatting (normal/bold/italic) and color
    options
  - **Address Prefix Support**: Full prefix system for addresses with emoji and text options (📍, 🏢, Address:, etc.)
  - **Single-line Address Option**: Toggle between multi-line and comma-separated address display
  - **Enhanced UI Layout**: Three-column color picker layout, disclaimer section repositioned above logo settings
  - **Improved Responsiveness**: Optimized color picker widths (100px→80px desktop, 60px→50px mobile)
  - **Smart Prefix Sizing**: Dynamic prefix column width calculation (85px desktop, 70px mobile)
  - **Enhanced Dark Mode**: Complete dark mode support for new disclaimer components
  - **Technical Improvements**: Fixed JavaScript signature generation width limits (45px→85px max), improved CSS
    specificity
  - **UX Enhancements**: Copy button moved closer to preview, condensed layout spacing, improved mobile experience
- **v1.6.0**: Major code architecture improvements and custom layout system
  - **Refactored codebase**: Replaced parameter-heavy functions with clean configuration objects
  - **Custom Layout System**: User-defined HTML templates with dynamic placeholders
  - **Template Examples**: Built-in simple, corporate, and creative template examples
  - **Placeholder System**: Comprehensive placeholder support for all signature elements
  - **Improved Maintainability**: Object-oriented configuration management for easier development
  - **Enhanced Code Quality**: Cleaner function signatures and better separation of concerns
- **v1.5.0**: Enhanced prefix system with emoji support and visual layout improvements
  - Added emoji prefixes for all contact fields (📞 📧 ✉️ 🌐 🔗)
  - Extended prefix options with lowercase variants (t:, p:, e:, w:, m:)
  - Added visual emoji icons to layout chooser buttons (🏛️ 🎨 ✨ 📋)
  - Improved email client compatibility with modern emoji support
- **v1.4.0**: Semantic versioning implementation with improved cache management
- **v1.3.x**: Refined UI alignment and user experience improvements
- **v1.2.x**: Enhanced color system with preview circles
- **v1.1.x**: Complete internationalization implementation
- **v1.0.x**: Dark mode system integration and modular architecture

## 🆘 **Troubleshooting**

### **Common Issues**

- **Logo Not Showing**: Verify absolute URL and HTTPS hosting
- **Colors Not Applied**: Clear browser cache and reload
- **Copy Function Failed**: Use manual selection from HTML code panel
- **Mobile Display**: Test in actual email clients, not just browser preview
- **Font Issues**: Stick to web-safe fonts for maximum compatibility

### **Email Client Specific**

- **Outlook Desktop**: May require specific HTML formatting for complex layouts
- **Gmail Mobile**: Some advanced CSS may be simplified
- **Apple Mail**: Generally excellent support for all features
- **Thunderbird**: May need manual HTML paste in some cases

## 📞 **Support & Maintenance**

### **Self-Help**

- Check browser console for error messages
- Verify all external URLs use HTTPS protocol
- Test logo URLs in separate browser tab
- Clear localStorage to reset all settings
- Try different layouts if one doesn't work in specific email client

### **Feature Requests**

- Add new layouts using the customization guide
- Extend translations by modifying the translations object
- Enhance styling through the modular CSS structure

### **Development Guidelines**

**⚠️ IMPORTANT: Always update version.js when making changes!**

When implementing new features or bug fixes:

1. **Update Version**: Increment `VERSION` in `version.js` using semantic versioning and set `BUILD_DATE`
2. **Update Cache Busting**: Replace the old version with the new one in every `?v=` in `index.html` (stylesheet and
   three scripts); the template requests use `VERSION` automatically
3. **Document Changes**: Update the version in the feature list and add an entry to the version history in README
4. **Test Compatibility**: Verify email client compatibility, especially with emoji features

**Semantic Versioning Guidelines:**

- **Major (x.0.0)**: Breaking changes, major rewrites
- **Minor (x.y.0)**: New features, layout additions, significant enhancements
- **Patch (x.y.z)**: Bug fixes, small improvements, documentation updates

### **Deployment**

No build step. Every push to `main` is published to GitHub Pages by `.github/workflows/pages.yml`.

## 📄 **License**

[MIT](LICENSE)

---

**Professional Email Signature Builder** _Complete solution for professional email signatures with modern features_
