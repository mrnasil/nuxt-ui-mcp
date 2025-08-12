import { defineEventHandler, readBody, getMethod } from 'h3';
import { NuxtUIComponentAnalyzer } from '../../src/analyzers/component-analyzer';
import { NuxtUIConfigManager } from '../../src/config/config-manager';
import { NuxtUIToolProvider } from '../../src/tools/tool-provider';
import { NuxtUISchemaProvider } from '../../src/schemas/schema-provider';

// MCP Server instances
const componentAnalyzer = new NuxtUIComponentAnalyzer();
const configManager = new NuxtUIConfigManager();
const toolProvider = new NuxtUIToolProvider(componentAnalyzer, configManager);
const schemaProvider = new NuxtUISchemaProvider();

export default defineEventHandler(async (event) => {
  const method = getMethod(event);
  const body = await readBody(event);

  try {
    switch (method) {
      case 'POST':
        return await handleMCPRequest(body);
      default:
        return {
          error: 'Method not allowed',
          allowedMethods: ['POST']
        };
    }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    };
  }
});

async function handleMCPRequest(body: any) {
  const { action, params } = body;

  switch (action) {
    case 'list_tools':
      return {
        tools: toolProvider.getAvailableTools()
      };

    case 'call_tool':
      if (!params?.name) {
        throw new Error('Tool name is required');
      }
      return await toolProvider.callTool(params.name, params.arguments || {});

    case 'list_resources':
      return {
        resources: await schemaProvider.listResources()
      };

    case 'read_resource':
      if (!params?.uri) {
        throw new Error('Resource URI is required');
      }
      return {
        resource: await schemaProvider.readResource(params.uri)
      };

    case 'get_component_info':
      if (!params?.component_name) {
        throw new Error('Component name is required');
      }
      const component = componentAnalyzer.getComponent(params.component_name);
      return { component };

    case 'search_components':
      if (!params?.query) {
        throw new Error('Search query is required');
      }
      const components = componentAnalyzer.searchComponents(params.query);
      return { components };

    case 'get_components_by_category':
      if (!params?.category) {
        throw new Error('Category is required');
      }
      const categoryComponents = componentAnalyzer.getComponentsByCategory(params.category);
      return { components: categoryComponents };

    case 'validate_component_usage':
      if (!params?.component_name || !params?.props) {
        throw new Error('Component name and props are required');
      }
      const validation = componentAnalyzer.validateComponentUsage(params.component_name, params.props);
      return { validation };

    case 'get_ui_config':
      const config = configManager.getConfig();
      return { config };

    case 'update_ui_config':
      if (!params?.updates) {
        throw new Error('Updates are required');
      }
      configManager.updateConfig(params.updates);
      return { success: true, message: 'Configuration updated successfully' };

    case 'get_themes':
      const themes = configManager.getAllThemes();
      return { themes };

    case 'create_custom_theme':
      if (!params?.name || !params?.colors) {
        throw new Error('Theme name and colors are required');
      }
      configManager.createCustomTheme(params.name, params.colors, params.dark || false);
      return { success: true, message: `Theme '${params.name}' created successfully` };

    case 'generate_nuxt_config':
      const nuxtConfig = configManager.generateNuxtConfig();
      return { config: nuxtConfig };

    case 'generate_tailwind_config':
      const tailwindConfig = configManager.generateTailwindConfig();
      return { config: tailwindConfig };

    case 'generate_css_variables':
      if (!params?.theme_name) {
        throw new Error('Theme name is required');
      }
      const cssVariables = configManager.generateCSSVariables(params.theme_name);
      return { css: cssVariables };

    default:
      throw new Error(`Unknown action: ${action}`);
  }
}
