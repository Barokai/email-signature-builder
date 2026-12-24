// Template Manager - Handle template loading, parsing, and management
// Email Signature Builder - Template Management

// Template schema definition
class Template {
  constructor(data) {
    this.name = data.name || "Untitled Template";
    this.description = data.description || "";
    this.tags = data.tags || [];
    this.author = data.author || "Unknown";
    this.version = data.version || "1.0.0";
    this.category = data.category || "custom";
    this.placeholders = data.placeholders || [];
    this.preview = data.preview || "";
    this.content = data.content || "";
    this.isCustom = data.isCustom || false;
    this.source = data.source || "built-in"; // 'built-in', 'uploaded', 'localStorage'
    this.id = data.id || this.generateId();
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Validate template structure
  isValid() {
    return this.name && this.content && typeof this.content === "string";
  }

  // Get template metadata
  getMetadata() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      tags: this.tags,
      author: this.author,
      version: this.version,
      category: this.category,
      preview: this.preview,
      source: this.source,
      placeholders: this.placeholders
    };
  }
}

// Template Manager class
class TemplateManager {
  constructor() {
    this.templates = new Map();
    this.currentTemplate = null;
    this.templateDirectory = "./templates/";
    this.builtInTemplates = ["simple.json", "corporate.json", "creative.json", "maximum-showcase.json"];
    this.customTemplates = new Map(); // For uploaded/localStorage templates
  }

  // Initialize template manager
  async initialize() {
    await this.loadBuiltInTemplates();
    this.loadCustomTemplatesFromStorage();
  }

  // Load built-in templates from files
  async loadBuiltInTemplates() {
    for (const templateFile of this.builtInTemplates) {
      try {
        const response = await fetch(`${this.templateDirectory}${templateFile}?v=${window.APP_VERSION}`);
        if (response.ok) {
          const templateData = await response.json();
          templateData.source = "built-in";
          templateData.id = templateFile.replace(".json", "");
          const template = new Template(templateData);

          if (template.isValid()) {
            this.templates.set(template.id, template);
          } else {
            console.warn(`Invalid template: ${templateFile}`);
          }
        }
      } catch (error) {
        console.error(`Failed to load template ${templateFile}:`, error);
      }
    }
  }

  // Load custom templates from localStorage
  loadCustomTemplatesFromStorage() {
    try {
      const stored = localStorage.getItem("customTemplates");
      if (stored) {
        const customData = JSON.parse(stored);
        for (const [id, templateData] of Object.entries(customData)) {
          templateData.source = "localStorage";
          templateData.isCustom = true;
          const template = new Template(templateData);

          if (template.isValid()) {
            this.templates.set(id, template);
            this.customTemplates.set(id, template);
          }
        }
      }
    } catch (error) {
      console.error("Failed to load custom templates from storage:", error);
    }
  }

  // Save custom templates to localStorage
  saveCustomTemplatesToStorage() {
    try {
      const customData = {};
      for (const [id, template] of this.customTemplates) {
        customData[id] = {
          name: template.name,
          description: template.description,
          tags: template.tags,
          author: template.author,
          version: template.version,
          category: template.category,
          placeholders: template.placeholders,
          preview: template.preview,
          content: template.content,
          isCustom: true,
          source: "localStorage",
          id: template.id
        };
      }
      localStorage.setItem("customTemplates", JSON.stringify(customData));
    } catch (error) {
      console.error("Failed to save custom templates to storage:", error);
    }
  }

  // Add a template from uploaded file
  addUploadedTemplate(templateData, filename) {
    try {
      templateData.source = "uploaded";
      templateData.isCustom = true;
      templateData.id = templateData.id || filename.replace(/\.[^/.]+$/, "");

      const template = new Template(templateData);

      if (template.isValid()) {
        this.templates.set(template.id, template);
        this.customTemplates.set(template.id, template);
        this.saveCustomTemplatesToStorage();
        return template;
      } else {
        throw new Error("Invalid template structure");
      }
    } catch (error) {
      console.error("Failed to add uploaded template:", error);
      throw error;
    }
  }

  // Get template by ID
  getTemplate(id) {
    return this.templates.get(id);
  }

  // Get all templates
  getAllTemplates() {
    return Array.from(this.templates.values());
  }

  // Get templates by category
  getTemplatesByCategory(category) {
    return this.getAllTemplates().filter(template => template.category === category);
  }

  // Get templates by tags
  getTemplatesByTags(tags) {
    return this.getAllTemplates().filter(template => tags.some(tag => template.tags.includes(tag)));
  }

  // Set current template
  setCurrentTemplate(id) {
    const template = this.getTemplate(id);
    if (template) {
      this.currentTemplate = template;
      return template;
    }
    return null;
  }

  // Get current template
  getCurrentTemplate() {
    return this.currentTemplate;
  }

  // Remove custom template
  removeCustomTemplate(id) {
    const template = this.templates.get(id);
    if (template && template.isCustom) {
      this.templates.delete(id);
      this.customTemplates.delete(id);
      this.saveCustomTemplatesToStorage();

      // If this was the current template, clear it
      if (this.currentTemplate && this.currentTemplate.id === id) {
        this.currentTemplate = null;
      }

      return true;
    }
    return false;
  }

  // Create template from current custom input
  createTemplateFromInput(name, content, metadata = {}) {
    const templateData = {
      name: name || "Custom Template",
      description: metadata.description || "User created template",
      tags: metadata.tags || ["custom"],
      author: metadata.author || "User",
      version: "1.0.0",
      category: "custom",
      placeholders: this.extractPlaceholders(content),
      preview: metadata.preview || "Custom template",
      content: content,
      isCustom: true,
      source: "localStorage"
    };

    return this.addUploadedTemplate(templateData, `custom-${Date.now()}.json`);
  }

  // Extract placeholders from template content
  extractPlaceholders(content) {
    const placeholderRegex = /\{\{([^}]+)\}\}/g;
    const placeholders = new Set();
    let match;

    while ((match = placeholderRegex.exec(content)) !== null) {
      placeholders.add(match[1]);
    }

    return Array.from(placeholders);
  }

  // Export template as JSON
  exportTemplate(id) {
    const template = this.getTemplate(id);
    if (template) {
      const exportData = {
        name: template.name,
        description: template.description,
        tags: template.tags,
        author: template.author,
        version: template.version,
        category: template.category,
        placeholders: template.placeholders,
        preview: template.preview,
        content: template.content
      };

      return JSON.stringify(exportData, null, 2);
    }
    return null;
  }
}

// Global template manager instance
window.templateManager = new TemplateManager();
