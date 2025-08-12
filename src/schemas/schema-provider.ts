import { Resource } from '@modelcontextprotocol/sdk/types.js';

export class NuxtUISchemaProvider {
  private schemas: Map<string, Resource> = new Map();

  constructor() {
    this.initializeSchemas();
  }

  private initializeSchemas() {
    // UButton schema
    this.schemas.set('ubutton-schema', {
      uri: 'nuxt-ui://schemas/ubutton',
      name: 'UButton Schema',
      description: 'TypeScript schema for UButton component',
      mimeType: 'application/json',
      contents: [{
        uri: 'nuxt-ui://schemas/ubutton',
        mimeType: 'application/json',
        text: JSON.stringify({
          type: 'object',
          properties: {
            color: {
              type: 'string',
              enum: ['primary', 'secondary', 'success', 'warning', 'danger', 'info'],
              default: 'primary',
              description: 'Button color'
            },
            variant: {
              type: 'string',
              enum: ['solid', 'outline', 'ghost', 'soft', 'link'],
              default: 'solid',
              description: 'Button variant'
            },
            size: {
              type: 'string',
              enum: ['xs', 'sm', 'md', 'lg', 'xl'],
              default: 'md',
              description: 'Button size'
            },
            disabled: {
              type: 'boolean',
              default: false,
              description: 'Whether the button is disabled'
            },
            loading: {
              type: 'boolean',
              default: false,
              description: 'Loading state'
            },
            icon: {
              type: 'string',
              description: 'Icon name'
            },
            trailing: {
              type: 'boolean',
              default: false,
              description: 'Whether the icon is on the right side'
            }
          },
          additionalProperties: false
        }, null, 2)
      }]
    });

    // UInput schema
    this.schemas.set('uinput-schema', {
      uri: 'nuxt-ui://schemas/uinput',
      name: 'UInput Schema',
      description: 'TypeScript schema for UInput component',
      mimeType: 'application/json',
      contents: [{
        uri: 'nuxt-ui://schemas/uinput',
        mimeType: 'application/json',
        text: JSON.stringify({
          type: 'object',
          properties: {
            modelValue: {
              type: ['string', 'number'],
              description: 'V-model value'
            },
            type: {
              type: 'string',
              enum: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
              default: 'text',
              description: 'Input type'
            },
            placeholder: {
              type: 'string',
              description: 'Placeholder text'
            },
            disabled: {
              type: 'boolean',
              default: false,
              description: 'Whether input is disabled'
            },
            size: {
              type: 'string',
              enum: ['xs', 'sm', 'md', 'lg', 'xl'],
              default: 'md',
              description: 'Input size'
            },
            icon: {
              type: 'string',
              description: 'Icon name'
            },
            trailing: {
              type: 'boolean',
              default: false,
              description: 'Whether the icon is on the right side'
            },
            required: {
              type: 'boolean',
              default: false,
              description: 'Whether field is required'
            },
            readonly: {
              type: 'boolean',
              default: false,
              description: 'Whether field is readonly'
            }
          },
          additionalProperties: false
        }, null, 2)
      }]
    });

    // UCard schema
    this.schemas.set('ucard-schema', {
      uri: 'nuxt-ui://schemas/ucard',
      name: 'UCard Schema',
      description: 'TypeScript schema for UCard component',
      mimeType: 'application/json',
      contents: [{
        uri: 'nuxt-ui://schemas/ucard',
        mimeType: 'application/json',
        text: JSON.stringify({
          type: 'object',
          properties: {
            ui: {
              type: 'object',
              description: 'UI configuration',
              properties: {
                base: {
                  type: 'string',
                  description: 'Base CSS classes'
                },
                header: {
                  type: 'object',
                  description: 'Header configuration'
                },
                body: {
                  type: 'object',
                  description: 'Body configuration'
                },
                footer: {
                  type: 'object',
                  description: 'Footer configuration'
                }
              }
            },
            padding: {
              type: 'string',
              enum: ['xs', 'sm', 'md', 'lg', 'xl'],
              default: 'md',
              description: 'Card padding'
            },
            shadow: {
              type: 'string',
              enum: ['none', 'sm', 'md', 'lg', 'xl'],
              default: 'md',
              description: 'Card shadow'
            }
          },
          additionalProperties: false
        }, null, 2)
      }]
    });

    // Nuxt UI Configuration schema
    this.schemas.set('nuxt-ui-config-schema', {
      uri: 'nuxt-ui://schemas/config',
      name: 'Nuxt UI Config Schema',
      description: 'Nuxt UI configuration schema',
      mimeType: 'application/json',
      contents: [{
        uri: 'nuxt-ui://schemas/config',
        mimeType: 'application/json',
        text: JSON.stringify({
          type: 'object',
          properties: {
            global: {
              type: 'boolean',
              default: true,
              description: 'Global component registration'
            },
            icons: {
              type: 'array',
              items: {
                type: 'string'
              },
              default: ['heroicons'],
              description: 'Icon sets'
            },
            colors: {
              type: 'object',
              properties: {
                primary: {
                  type: 'string',
                  description: 'Primary color'
                },
                secondary: {
                  type: 'string',
                  description: 'Secondary color'
                },
                success: {
                  type: 'string',
                  description: 'Success color'
                },
                warning: {
                  type: 'string',
                  description: 'Warning color'
                },
                danger: {
                  type: 'string',
                  description: 'Danger color'
                },
                info: {
                  type: 'string',
                  description: 'Info color'
                }
              },
              additionalProperties: true
            },
            fonts: {
              type: 'object',
              properties: {
                sans: {
                  type: 'array',
                  items: {
                    type: 'string'
                  },
                  description: 'Sans-serif font family'
                },
                mono: {
                  type: 'array',
                  items: {
                    type: 'string'
                  },
                  description: 'Monospace font family'
                }
              }
            },
            spacing: {
              type: 'object',
              additionalProperties: {
                type: 'string'
              },
              description: 'Spacing values'
            },
            borderRadius: {
              type: 'object',
              additionalProperties: {
                type: 'string'
              },
              description: 'Border radius values'
            },
            breakpoints: {
              type: 'object',
              additionalProperties: {
                type: 'string'
              },
              description: 'Breakpoint values'
            }
          },
          additionalProperties: true
        }, null, 2)
      }]
    });

    // Theme schema
    this.schemas.set('theme-schema', {
      uri: 'nuxt-ui://schemas/theme',
      name: 'Theme Schema',
      description: 'Theme configuration schema',
      mimeType: 'application/json',
      contents: [{
        uri: 'nuxt-ui://schemas/theme',
        mimeType: 'application/json',
        text: JSON.stringify({
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'Theme name'
            },
            description: {
              type: 'string',
              description: 'Theme description'
            },
            colors: {
              type: 'object',
              properties: {
                background: {
                  type: 'string',
                  description: 'Background color'
                },
                foreground: {
                  type: 'string',
                  description: 'Foreground color'
                },
                muted: {
                  type: 'string',
                  description: 'Muted color'
                },
                'muted-foreground': {
                  type: 'string',
                  description: 'Muted foreground color'
                },
                border: {
                  type: 'string',
                  description: 'Border color'
                },
                input: {
                  type: 'string',
                  description: 'Input background color'
                },
                primary: {
                  type: 'string',
                  description: 'Primary color'
                },
                'primary-foreground': {
                  type: 'string',
                  description: 'Primary foreground color'
                },
                secondary: {
                  type: 'string',
                  description: 'Secondary color'
                },
                'secondary-foreground': {
                  type: 'string',
                  description: 'Secondary foreground color'
                },
                accent: {
                  type: 'string',
                  description: 'Accent color'
                },
                'accent-foreground': {
                  type: 'string',
                  description: 'Accent foreground color'
                },
                destructive: {
                  type: 'string',
                  description: 'Destructive color'
                },
                'destructive-foreground': {
                  type: 'string',
                  description: 'Destructive foreground color'
                },
                ring: {
                  type: 'string',
                  description: 'Ring color'
                }
              },
              additionalProperties: true
            },
            dark: {
              type: 'boolean',
              default: false,
              description: 'Is it a dark theme?'
            }
          },
          required: ['name', 'colors']
        }, null, 2)
      }]
    });
  }

  async listResources(): Promise<Resource[]> {
    return Array.from(this.schemas.values());
  }

  async readResource(uri: string): Promise<Resource | undefined> {
    return this.schemas.get(uri);
  }

  getSchema(componentName: string): Resource | undefined {
    const schemaKey = `${componentName.toLowerCase()}-schema`;
    return this.schemas.get(schemaKey);
  }

  getAllSchemas(): Resource[] {
    return Array.from(this.schemas.values());
  }

  addCustomSchema(name: string, schema: any): void {
    const resource: Resource = {
      uri: `nuxt-ui://schemas/custom/${name}`,
      name: `${name} Schema`,
      description: `Custom ${name} schema`,
      mimeType: 'application/json',
      contents: [{
        uri: `nuxt-ui://schemas/custom/${name}`,
        mimeType: 'application/json',
        text: JSON.stringify(schema, null, 2)
      }]
    };

    this.schemas.set(`custom-${name}-schema`, resource);
  }
}
