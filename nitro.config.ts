import { defineNitroConfig } from 'nitropack/config';

export default defineNitroConfig({
  // Compatibility date
  compatibilityDate: '2025-08-12',
  
  // TypeScript configuration
  typescript: {
    generateTsConfig: true
  },
  
  // API routes
  routeRules: {
    '/api/mcp': {
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    }
  },

  // Runtime configuration
  runtimeConfig: {
    mcp: {
      serverName: 'nuxt-ui-mcp-server',
      version: '1.0.0'
    }
  },

  // Logging
  logLevel: 'verbose',
  
  // Development settings
  devServer: {
    watch: ['routes/**/*', 'server/**/*']
  }
});
