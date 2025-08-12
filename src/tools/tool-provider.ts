import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { NuxtUIComponentAnalyzer } from '../analyzers/component-analyzer';
import { NuxtUIConfigManager } from '../config/config-manager';


export class NuxtUIToolProvider {
  private componentAnalyzer: NuxtUIComponentAnalyzer;
  private configManager: NuxtUIConfigManager;

  constructor(
    componentAnalyzer: NuxtUIComponentAnalyzer,
    configManager: NuxtUIConfigManager
  ) {
    this.componentAnalyzer = componentAnalyzer;
    this.configManager = configManager;
  }

  getAvailableTools(): Tool[] {
    return [
      {
        name: 'get_component_info',
        description: 'Gets detailed information about a specific Nuxt UI component',
        inputSchema: {
          type: 'object',
          properties: {
            component_name: {
              type: 'string',
              description: 'Component name (e.g: UButton, UInput, UCard)'
            }
          },
          required: ['component_name']
        }
      },
      {
        name: 'search_components',
        description: 'Searches Nuxt UI components based on a search query',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Search query'
            }
          },
          required: ['query']
        }
      },
      {
        name: 'get_components_by_category',
        description: 'Lists all components in a specific category',
        inputSchema: {
          type: 'object',
          properties: {
            category: {
              type: 'string',
              description: 'Component category (Form, Layout, Data Display, etc.)'
            }
          },
          required: ['category']
        }
      },
      {
        name: 'validate_component_usage',
        description: 'Validates component usage and reports errors',
        inputSchema: {
          type: 'object',
          properties: {
            component_name: {
              type: 'string',
              description: 'Component name'
            },
            props: {
              type: 'object',
              description: 'Component props'
            }
          },
          required: ['component_name', 'props']
        }
      },
      {
        name: 'get_component_examples',
        description: 'Gets usage examples for a specific component',
        inputSchema: {
          type: 'object',
          properties: {
            component_name: {
              type: 'string',
              description: 'Component name'
            }
          },
          required: ['component_name']
        }
      },
      {
        name: 'generate_component_code',
        description: 'Generates Vue code for a specific component',
        inputSchema: {
          type: 'object',
          properties: {
            component_name: {
              type: 'string',
              description: 'Component name'
            },
            props: {
              type: 'object',
              description: 'Component props'
            },
            content: {
              type: 'string',
              description: 'Component content (optional)'
            }
          },
          required: ['component_name']
        }
      },
      {
        name: 'get_ui_config',
        description: 'Gets the current Nuxt UI configuration',
        inputSchema: {
          type: 'object',
          properties: {},
          required: []
        }
      },
      {
        name: 'update_ui_config',
        description: 'Updates the Nuxt UI configuration',
        inputSchema: {
          type: 'object',
          properties: {
            colors: {
              type: 'object',
              description: 'Color configuration'
            },
            fonts: {
              type: 'object',
              description: 'Font configuration'
            },
            spacing: {
              type: 'object',
              description: 'Spacing configuration'
            }
          },
          required: []
        }
      },
      {
        name: 'get_themes',
        description: 'Lists available themes',
        inputSchema: {
          type: 'object',
          properties: {},
          required: []
        }
      },
      {
        name: 'create_custom_theme',
        description: 'Creates a custom theme',
        inputSchema: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'Theme name'
            },
            colors: {
              type: 'object',
              description: 'Theme colors'
            },
            dark: {
              type: 'boolean',
              description: 'Is it a dark theme?'
            }
          },
          required: ['name', 'colors']
        }
      },
      {
        name: 'generate_nuxt_config',
        description: 'Generates Nuxt configuration file',
        inputSchema: {
          type: 'object',
          properties: {},
          required: []
        }
      },
      {
        name: 'generate_tailwind_config',
        description: 'Generates Tailwind CSS configuration file',
        inputSchema: {
          type: 'object',
          properties: {},
          required: []
        }
      }
    ];
  }

  async callTool(name: string, args: Record<string, any>): Promise<{
    content: Array<{
      type: string;
      text: string;
    }>;
  }> {
    try {
      switch (name) {
        case 'get_component_info':
          return await this.getComponentInfo(args.component_name);
        
        case 'search_components':
          return await this.searchComponents(args.query);
        
        case 'get_components_by_category':
          return await this.getComponentsByCategory(args.category);
        
        case 'validate_component_usage':
          return await this.validateComponentUsage(args.component_name, args.props);
        
        case 'get_component_examples':
          return await this.getComponentExamples(args.component_name);
        
        case 'generate_component_code':
          return await this.generateComponentCode(args.component_name, args.props, args.content);
        
        case 'get_ui_config':
          return await this.getUIConfig();
        
        case 'update_ui_config':
          return await this.updateUIConfig(args);
        
        case 'get_themes':
          return await this.getThemes();
        
        case 'create_custom_theme':
          return await this.createCustomTheme(args.name, args.colors, args.dark);
        
        case 'generate_nuxt_config':
          return await this.generateNuxtConfig();
        
        case 'generate_tailwind_config':
          return await this.generateTailwindConfig();
        
        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }]
      };
    }
  }

  private async getComponentInfo(componentName: string) {
    const component = this.componentAnalyzer.getComponent(componentName);
    if (!component) {
      return {
        content: [{
          type: 'text',
          text: `Component '${componentName}' not found.`
        }]
      };
    }

    const info = `
# ${component.name}

**Category:** ${component.category}
**Description:** ${component.description}

## Props
${component.props.map(prop => 
  `- **${prop.name}** (${prop.type})${prop.required ? ' *required*' : ''}${prop.default ? ` - Default: ${prop.default}` : ''}
  ${prop.description}${prop.options ? `\n  Valid values: ${prop.options.join(', ')}` : ''}`
).join('\n')}

## Slots
${component.slots.map(slot => 
  `- **${slot.name}**: ${slot.description}`
).join('\n')}

## Events
${component.events.map(event => 
  `- **${event.name}**: ${event.description}`
).join('\n')}

## Variants
${component.variants.map(variant => 
  `- **${variant.name}**: ${variant.description}`
).join('\n')}
`;

    return {
      content: [{
        type: 'text',
        text: info
      }]
    };
  }

  private async searchComponents(query: string) {
    const components = this.componentAnalyzer.searchComponents(query);
    
    if (components.length === 0) {
      return {
        content: [{
          type: 'text',
          text: `No components found for query '${query}'.`
        }]
      };
    }

    const result = components.map(comp => 
      `- **${comp.name}** (${comp.category}): ${comp.description}`
    ).join('\n');

    return {
      content: [{
        type: 'text',
        text: `Found components:\n\n${result}`
      }]
    };
  }

  private async getComponentsByCategory(category: string) {
    const components = this.componentAnalyzer.getComponentsByCategory(category);
    
    if (components.length === 0) {
      return {
        content: [{
          type: 'text',
          text: `No components found in category '${category}'.`
        }]
      };
    }

    const result = components.map(comp => 
      `- **${comp.name}**: ${comp.description}`
    ).join('\n');

    return {
      content: [{
        type: 'text',
        text: `Components in ${category} category:\n\n${result}`
      }]
    };
  }

  private async validateComponentUsage(componentName: string, props: Record<string, any>) {
    const validation = this.componentAnalyzer.validateComponentUsage(componentName, props);
    
    let result = `**${componentName}** component validation results:\n\n`;
    
    if (validation.valid) {
      result += "✅ **Valid usage**\n";
    } else {
      result += "❌ **Invalid usage**\n";
    }

    if (validation.errors.length > 0) {
      result += "\n**Errors:**\n";
      validation.errors.forEach(error => {
        result += `- ❌ ${error}\n`;
      });
    }

    if (validation.warnings.length > 0) {
      result += "\n**Warnings:**\n";
      validation.warnings.forEach(warning => {
        result += `- ⚠️ ${warning}\n`;
      });
    }

    return {
      content: [{
        type: 'text',
        text: result
      }]
    };
  }

  private async getComponentExamples(componentName: string) {
    const examples = this.componentAnalyzer.getComponentExamples(componentName);
    
    if (examples.length === 0) {
      return {
        content: [{
          type: 'text',
          text: `No examples found for component '${componentName}'.`
        }]
      };
    }

    const result = examples.map(example => 
      `## ${example.name}\n${example.description}\n\n\`\`\`vue\n${example.code}\n\`\`\`\n`
    ).join('\n');

    return {
      content: [{
        type: 'text',
        text: `${componentName} component examples:\n\n${result}`
      }]
    };
  }

  private async generateComponentCode(componentName: string, props: Record<string, any> = {}, content?: string) {
    const component = this.componentAnalyzer.getComponent(componentName);
    if (!component) {
      return {
        content: [{
          type: 'text',
          text: `Component '${componentName}' not found.`
        }]
      };
    }

    const propString = Object.entries(props)
      .map(([key, value]) => {
        if (typeof value === 'string') {
          return `${key}="${value}"`;
        }
        return `:${key}="${JSON.stringify(value)}"`;
      })
      .join(' ');

    const code = `<${componentName}${propString ? ` ${propString}` : ''}>${content || ''}</${componentName}>`;

    return {
      content: [{
        type: 'text',
        text: `Generated code:\n\n\`\`\`vue\n${code}\n\`\`\``
      }]
    };
  }

  private async getUIConfig() {
    const config = this.configManager.getConfig();
    return {
      content: [{
        type: 'text',
        text: `Current Nuxt UI configuration:\n\n\`\`\`json\n${JSON.stringify(config, null, 2)}\n\`\`\``
      }]
    };
  }

  private async updateUIConfig(updates: any) {
    this.configManager.updateConfig(updates);
    return {
      content: [{
        type: 'text',
        text: 'Nuxt UI configuration updated successfully.'
      }]
    };
  }

  private async getThemes() {
    const themes = this.configManager.getAllThemes();
    const result = themes.map(theme => 
      `- **${theme.name}**: ${theme.description}${theme.dark ? ' (Dark theme)' : ' (Light theme)'}`
    ).join('\n');

    return {
      content: [{
        type: 'text',
        text: `Available themes:\n\n${result}`
      }]
    };
  }

  private async createCustomTheme(name: string, colors: Record<string, string>, dark: boolean = false) {
    this.configManager.createCustomTheme(name, colors, dark);
    return {
      content: [{
        type: 'text',
        text: `Theme '${name}' created successfully.`
      }]
    };
  }

  private async generateNuxtConfig() {
    const config = this.configManager.generateNuxtConfig();
    return {
      content: [{
        type: 'text',
        text: `Nuxt configuration file:\n\n\`\`\`typescript\n${config}\n\`\`\``
      }]
    };
  }

  private async generateTailwindConfig() {
    const config = this.configManager.generateTailwindConfig();
    return {
      content: [{
        type: 'text',
        text: `Tailwind CSS configuration file:\n\n\`\`\`typescript\n${config}\n\`\`\``
      }]
    };
  }
}
