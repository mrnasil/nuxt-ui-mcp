

export interface NuxtUIConfig {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    danger: string;
    info: string;
  };
  fonts: {
    sans: string[];
    mono: string[];
  };
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  breakpoints: Record<string, string>;
  components: Record<string, any>;
}

export interface ThemeConfig {
  name: string;
  description: string;
  colors: Record<string, string>;
  dark: boolean;
}

export class NuxtUIConfigManager {
  private config: NuxtUIConfig;
  private themes: Map<string, ThemeConfig> = new Map();

  constructor() {
    this.config = this.getDefaultConfig();
    this.initializeThemes();
  }

  private getDefaultConfig(): NuxtUIConfig {
    return {
      colors: {
        primary: '#3B82F6',
        secondary: '#6B7280',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        info: '#06B6D4'
      },
      fonts: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      spacing: {
        '0': '0px',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
        '40': '10rem',
        '48': '12rem',
        '56': '14rem',
        '64': '16rem'
      },
      borderRadius: {
        'none': '0px',
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px'
      },
      breakpoints: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px'
      },
      components: {}
    };
  }

  private initializeThemes() {
    // Light theme
    this.themes.set('light', {
      name: 'Light Theme',
      description: 'Default light theme',
      colors: {
        background: '#FFFFFF',
        foreground: '#1F2937',
        muted: '#F9FAFB',
        'muted-foreground': '#6B7280',
        border: '#E5E7EB',
        input: '#FFFFFF',
        primary: '#3B82F6',
        'primary-foreground': '#FFFFFF',
        secondary: '#F3F4F6',
        'secondary-foreground': '#1F2937',
        accent: '#F3F4F6',
        'accent-foreground': '#1F2937',
        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
        ring: '#3B82F6'
      },
      dark: false
    });

    // Dark theme
    this.themes.set('dark', {
      name: 'Dark Theme',
      description: 'Default dark theme',
      colors: {
        background: '#0F172A',
        foreground: '#F8FAFC',
        muted: '#1E293B',
        'muted-foreground': '#94A3B8',
        border: '#334155',
        input: '#1E293B',
        primary: '#3B82F6',
        'primary-foreground': '#FFFFFF',
        secondary: '#1E293B',
        'secondary-foreground': '#F8FAFC',
        accent: '#1E293B',
        'accent-foreground': '#F8FAFC',
        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
        ring: '#3B82F6'
      },
      dark: true
    });

    // Custom theme
    this.themes.set('custom', {
      name: 'Custom Theme',
      description: 'User-defined custom theme',
      colors: {
        background: '#FFFFFF',
        foreground: '#1F2937',
        muted: '#F9FAFB',
        'muted-foreground': '#6B7280',
        border: '#E5E7EB',
        input: '#FFFFFF',
        primary: '#8B5CF6',
        'primary-foreground': '#FFFFFF',
        secondary: '#F3F4F6',
        'secondary-foreground': '#1F2937',
        accent: '#F3F4F6',
        'accent-foreground': '#1F2937',
        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
        ring: '#8B5CF6'
      },
      dark: false
    });
  }

  getConfig(): NuxtUIConfig {
    return { ...this.config };
  }

  updateConfig(updates: Partial<NuxtUIConfig>): void {
    this.config = { ...this.config, ...updates };
  }

  getTheme(name: string): ThemeConfig | undefined {
    return this.themes.get(name);
  }

  getAllThemes(): ThemeConfig[] {
    return Array.from(this.themes.values());
  }

  createCustomTheme(name: string, colors: Record<string, string>, dark: boolean = false): void {
    this.themes.set(name, {
      name,
      description: `Custom theme: ${name}`,
      colors,
      dark
    });
  }

  generateNuxtConfig(): string {
    return `export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  ui: {
    global: true,
    icons: ['heroicons'],
    colors: ${JSON.stringify(this.config.colors, null, 2)},
    fonts: ${JSON.stringify(this.config.fonts, null, 2)},
    spacing: ${JSON.stringify(this.config.spacing, null, 2)},
    borderRadius: ${JSON.stringify(this.config.borderRadius, null, 2)},
    breakpoints: ${JSON.stringify(this.config.breakpoints, null, 2)}
  }
})`;
  }

  generateTailwindConfig(): string {
    return `import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: ${JSON.stringify(this.config.colors, null, 2)},
      fontFamily: ${JSON.stringify(this.config.fonts, null, 2)},
      spacing: ${JSON.stringify(this.config.spacing, null, 2)},
      borderRadius: ${JSON.stringify(this.config.borderRadius, null, 2)},
      screens: ${JSON.stringify(this.config.breakpoints, null, 2)}
    }
  },
  plugins: []
} satisfies Config`;
  }

  generateCSSVariables(themeName: string): string {
    const theme = this.getTheme(themeName);
    if (!theme) {
      throw new Error(`Theme '${themeName}' not found`);
    }

    const variables = Object.entries(theme.colors)
      .map(([key, value]) => `  --${key}: ${value};`)
      .join('\n');

    return `:root {
${variables}
}`;
  }

  validateConfig(config: Partial<NuxtUIConfig>): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    // Check color values
    if (config.colors) {
      for (const [colorName, colorValue] of Object.entries(config.colors)) {
        if (!this.isValidColor(colorValue)) {
          errors.push(`Invalid color value '${colorValue}' for '${colorName}'`);
        }
      }
    }

    // Check font values
    if (config.fonts) {
      for (const [fontType, fontStack] of Object.entries(config.fonts)) {
        if (!Array.isArray(fontStack)) {
          errors.push(`Font '${fontType}' should be an array`);
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  private isValidColor(color: string): boolean {
    // Hex color check
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) {
      return true;
    }

    // RGB/RGBA check
    if (/^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/.test(color)) {
      return true;
    }

    // RGBA check
    if (/^rgba\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3}),\s*([0-9]*[.]?[0-9]+)\)$/.test(color)) {
      return true;
    }

    // CSS color names
    const cssColors = [
      'black', 'white', 'red', 'green', 'blue', 'yellow', 'cyan', 'magenta',
      'transparent', 'currentColor', 'inherit', 'initial', 'unset'
    ];
    
    return cssColors.includes(color.toLowerCase());
  }

  getComponentConfig(componentName: string): any {
    return this.config.components[componentName] || {};
  }

  setComponentConfig(componentName: string, config: any): void {
    this.config.components[componentName] = config;
  }
}
