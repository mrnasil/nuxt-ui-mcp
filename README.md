# Nuxt UI MCP Server

A Model Context Protocol (MCP) server developed with [Nitro](https://nitro.build/) that understands [Nuxt UI](https://ui.nuxt.com/) components and has full knowledge of all their configurations.

## 🚀 Features

- **Component Analysis**: Detailed analysis of all Nuxt UI components
- **Configuration Management**: UI configuration and theme management
- **Code Generation**: Generate Vue code for component usage
- **Validation**: Validate component usage and error reporting
- **Schema Support**: TypeScript schemas and JSON Schema support
- **Theme System**: Light/dark theme and custom theme creation
- **API Endpoints**: RESTful API with MCP protocol support

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Run MCP server in development mode
pnpm run dev

# Run Nitro server in development mode
pnpm run nitro:dev

# Build TypeScript
pnpm run build

# Build Nitro production
pnpm run nitro:build

# Run in production
pnpm start

# Preview Nitro build
pnpm run preview

# Type checking
pnpm run type-check

# Lint code
pnpm run lint
```

## 🔧 Usage

### As MCP Server

```bash
# Start the server
node dist/index.js
```

### As HTTP API

```bash
# Health check
curl http://localhost:3000/health

# Get component info
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "action": "get_component_info",
    "params": {
      "component_name": "UButton"
    }
  }'

# Search components
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "action": "search_components",
    "params": {
      "query": "button"
    }
  }'
```

## 🛠️ Available Tools

### Component Tools

- `get_component_info`: Get component details
- `search_components`: Search components
- `get_components_by_category`: List components by category
- `validate_component_usage`: Validate component usage
- `get_component_examples`: Get component examples
- `generate_component_code`: Generate Vue code

### Configuration Tools

- `get_ui_config`: Get UI configuration
- `update_ui_config`: Update UI configuration
- `get_themes`: List available themes
- `create_custom_theme`: Create custom theme
- `generate_nuxt_config`: Generate Nuxt configuration
- `generate_tailwind_config`: Generate Tailwind configuration

## 📚 Supported Components

### Form Components
- **UButton**: Versatile button component
- **UInput**: Text input component
- **USelect**: Select component
- **UCheckbox**: Checkbox component
- **URadio**: Radio button component

### Layout Components
- **UCard**: Card component
- **UContainer**: Container component
- **UGrid**: Grid system
- **UFlex**: Flexbox component

### Data Display Components
- **UTable**: Table component
- **UBadge**: Badge component
- **UAvatar**: Avatar component
- **UProgress**: Progress bar

## 🎨 Theme System

### Default Themes
- **Light**: Light theme
- **Dark**: Dark theme
- **Custom**: Custom theme

### Creating Custom Themes

```javascript
// Create custom theme
{
  "action": "create_custom_theme",
  "params": {
    "name": "my-theme",
    "colors": {
      "primary": "#8B5CF6",
      "secondary": "#6B7280",
      "background": "#FFFFFF",
      "foreground": "#1F2937"
    },
    "dark": false
  }
}
```

## 🔍 API Endpoints

### Health Check
```
GET /health
```

### MCP API
```
POST /api/mcp
```

**Request Body:**
```json
{
  "action": "action_name",
  "params": {
    // parameters based on action
  }
}
```

## 📋 Example Usage

### 1. UButton Component Info

```bash
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "action": "get_component_info",
    "params": {
      "component_name": "UButton"
    }
  }'
```

### 2. Generate Component Code

```bash
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "action": "generate_component_code",
    "params": {
      "component_name": "UButton",
      "props": {
        "color": "primary",
        "size": "lg",
        "loading": true
      },
      "content": "Save"
    }
  }'
```

### 3. Validate Component Usage

```bash
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "action": "validate_component_usage",
    "params": {
      "component_name": "UButton",
      "props": {
        "color": "invalid-color",
        "size": "lg"
      }
    }
  }'
```

## 🏗️ Project Structure

```
├── src/
│   ├── analyzers/
│   │   └── component-analyzer.ts    # Component analysis engine
│   ├── config/
│   │   └── config-manager.ts        # Configuration manager
│   ├── tools/
│   │   └── tool-provider.ts         # MCP tool provider
│   ├── schemas/
│   │   └── schema-provider.ts       # Schema provider
│   └── index.ts                     # Main MCP server
├── routes/
│   └── api/
│       └── mcp.ts                   # HTTP API endpoint
├── nitro.config.ts                  # Nitro configuration
├── package.json                     # Project dependencies
└── README.md                        # This file
```

## 🔧 Development

### Adding New Components

1. Add the new component to the `initializeComponents()` method in `src/analyzers/component-analyzer.ts`
2. Define the component schema in `src/schemas/schema-provider.ts`
3. Add new tools if necessary

### Adding New Tools

1. Add the new tool to the `getAvailableTools()` method in `src/tools/tool-provider.ts`
2. Add the new tool handler in the `callTool()` method
3. Create custom methods if necessary

## 📄 License

MIT License

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

- GitHub Issues: [Project page](https://github.com/your-username/nuxt-ui-mcp-server)
- Email: your-email@example.com

## 🙏 Acknowledgments

- [Nitro](https://nitro.build/) - Modern server toolkit
- [Nuxt UI](https://ui.nuxt.com/) - Vue.js UI library
- [Model Context Protocol](https://modelcontextprotocol.io/) - AI model context protocol
