#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { NuxtUIComponentAnalyzer } from './analyzers/component-analyzer.js';
import { NuxtUIConfigManager } from './config/config-manager.js';
import { NuxtUIToolProvider } from './tools/tool-provider.js';


class NuxtUIMCPServer {
  private server: Server;
  private componentAnalyzer: NuxtUIComponentAnalyzer;
  private configManager: NuxtUIConfigManager;
  private toolProvider: NuxtUIToolProvider;


  constructor() {
    this.server = new Server(
      {
        name: 'nuxt-ui-mcp',
        version: '1.0.0',
      }
    );

    this.componentAnalyzer = new NuxtUIComponentAnalyzer();
    this.configManager = new NuxtUIConfigManager();
    this.toolProvider = new NuxtUIToolProvider(this.componentAnalyzer, this.configManager);


    this.setupToolHandlers();
    this.setupResourceHandlers();
  }

  private setupToolHandlers() {
    // Tools list
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: this.toolProvider.getAvailableTools(),
      };
    });

    // Tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      return await this.toolProvider.callTool(request.params.name, request.params.arguments || {});
    });
  }

  private setupResourceHandlers() {
    // This part should be implemented separately for MCP SDK's resources support
    // For now, a simple implementation
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Nuxt UI MCP Server started');
  }
}

// Start server
const server = new NuxtUIMCPServer();
server.run().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
