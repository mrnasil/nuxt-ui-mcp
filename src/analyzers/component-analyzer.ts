

export interface UIComponent {
  name: string;
  category: string;
  description: string;
  props: ComponentProp[];
  slots: ComponentSlot[];
  events: ComponentEvent[];
  examples: ComponentExample[];
  variants: ComponentVariant[];
}

export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  default?: any;
  description: string;
  options?: string[];
}

export interface ComponentSlot {
  name: string;
  description: string;
  props?: Record<string, any>;
}

export interface ComponentEvent {
  name: string;
  description: string;
  payload?: any;
}

export interface ComponentExample {
  name: string;
  description: string;
  code: string;
  preview?: string;
}

export interface ComponentVariant {
  name: string;
  description: string;
  props: Record<string, any>;
}

export class NuxtUIComponentAnalyzer {
  private components: Map<string, UIComponent> = new Map();

  constructor() {
    this.initializeComponents();
  }

  private initializeComponents() {
    // UButton component
    this.components.set('UButton', {
      name: 'UButton',
      category: 'Form',
      description: 'Versatile button component',
      props: [
        {
          name: 'color',
          type: 'string',
          required: false,
          default: 'primary',
          description: 'Button color',
          options: ['primary', 'secondary', 'success', 'warning', 'danger', 'info']
        },
        {
          name: 'variant',
          type: 'string',
          required: false,
          default: 'solid',
          description: 'Button variant',
          options: ['solid', 'outline', 'ghost', 'soft', 'link']
        },
        {
          name: 'size',
          type: 'string',
          required: false,
          default: 'md',
          description: 'Button size',
          options: ['xs', 'sm', 'md', 'lg', 'xl']
        },
        {
          name: 'disabled',
          type: 'boolean',
          required: false,
          default: false,
          description: 'Whether the button is disabled'
        },
        {
          name: 'loading',
          type: 'boolean',
          required: false,
          default: false,
          description: 'Loading state'
        }
      ],
      slots: [
        {
          name: 'default',
          description: 'Button content'
        },
        {
          name: 'leading',
          description: 'Left side icon'
        },
        {
          name: 'trailing',
          description: 'Right side icon'
        }
      ],
      events: [
        {
          name: 'click',
          description: 'Triggered when button is clicked'
        }
      ],
      examples: [
        {
          name: 'Basic Usage',
          description: 'Simple button example',
          code: '<UButton>Save</UButton>'
        },
        {
          name: 'Colored Button',
          description: 'Buttons with different colors',
          code: `<UButton color="primary">Primary</UButton>
<UButton color="success">Success</UButton>
<UButton color="warning">Warning</UButton>`
        }
      ],
      variants: [
        {
          name: 'outline',
          description: 'Outlined button',
          props: { variant: 'outline' }
        },
        {
          name: 'ghost',
          description: 'Transparent button',
          props: { variant: 'ghost' }
        }
      ]
    });

    // UInput component
    this.components.set('UInput', {
      name: 'UInput',
      category: 'Form',
      description: 'Text input component',
      props: [
        {
          name: 'modelValue',
          type: 'string | number',
          required: false,
          description: 'V-model value'
        },
        {
          name: 'type',
          type: 'string',
          required: false,
          default: 'text',
          description: 'Input type',
          options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search']
        },
        {
          name: 'placeholder',
          type: 'string',
          required: false,
          description: 'Placeholder text'
        },
        {
          name: 'disabled',
          type: 'boolean',
          required: false,
          default: false,
          description: 'Whether input is disabled'
        },
        {
          name: 'size',
          type: 'string',
          required: false,
          default: 'md',
          description: 'Input size',
          options: ['xs', 'sm', 'md', 'lg', 'xl']
        }
      ],
      slots: [
        {
          name: 'leading',
          description: 'Left side icon'
        },
        {
          name: 'trailing',
          description: 'Right side icon'
        }
      ],
      events: [
        {
          name: 'update:modelValue',
          description: 'Triggered when value changes'
        },
        {
          name: 'focus',
          description: 'Triggered when focused'
        },
        {
          name: 'blur',
          description: 'Triggered when focus is lost'
        }
      ],
      examples: [
        {
          name: 'Basic Input',
          description: 'Simple input example',
          code: '<UInput v-model="value" placeholder="Enter your name" />'
        }
      ],
      variants: []
    });

    // UCard component
    this.components.set('UCard', {
      name: 'UCard',
      category: 'Layout',
      description: 'Card component',
      props: [
        {
          name: 'ui',
          type: 'object',
          required: false,
          description: 'UI configuration'
        }
      ],
      slots: [
        {
          name: 'header',
          description: 'Card header'
        },
        {
          name: 'body',
          description: 'Card content'
        },
        {
          name: 'footer',
          description: 'Card footer'
        }
      ],
      events: [],
      examples: [
        {
          name: 'Basic Card',
          description: 'Simple card example',
          code: `<UCard>
  <template #header>
    <h3>Card Title</h3>
  </template>
  <template #body>
    <p>Card content goes here</p>
  </template>
</UCard>`
        }
      ],
      variants: []
    });
  }

  getComponent(name: string): UIComponent | undefined {
    return this.components.get(name);
  }

  getAllComponents(): UIComponent[] {
    return Array.from(this.components.values());
  }

  getComponentsByCategory(category: string): UIComponent[] {
    return this.getAllComponents().filter(comp => comp.category === category);
  }

  searchComponents(query: string): UIComponent[] {
    const lowercaseQuery = query.toLowerCase();
    return this.getAllComponents().filter(comp => 
      comp.name.toLowerCase().includes(lowercaseQuery) ||
      comp.description.toLowerCase().includes(lowercaseQuery) ||
      comp.category.toLowerCase().includes(lowercaseQuery)
    );
  }

  getComponentProps(name: string): ComponentProp[] {
    const component = this.getComponent(name);
    return component?.props || [];
  }

  getComponentExamples(name: string): ComponentExample[] {
    const component = this.getComponent(name);
    return component?.examples || [];
  }

  validateComponentUsage(componentName: string, props: Record<string, any>): {
    valid: boolean;
    errors: string[];
    warnings: string[];
  } {
    const component = this.getComponent(componentName);
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!component) {
      errors.push(`Component '${componentName}' not found`);
      return { valid: false, errors, warnings };
    }

    // Check required props
    const requiredProps = component.props.filter(prop => prop.required);
    for (const requiredProp of requiredProps) {
      if (!(requiredProp.name in props)) {
        errors.push(`Required prop '${requiredProp.name}' is missing`);
      }
    }

    // Check prop values
    for (const [propName, propValue] of Object.entries(props)) {
      const propDef = component.props.find(p => p.name === propName);
      if (propDef && propDef.options && !propDef.options.includes(propValue)) {
        warnings.push(`Invalid value for prop '${propName}': ${propValue}. Valid values: ${propDef.options.join(', ')}`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }
}
