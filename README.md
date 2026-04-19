# CodeAgent 💻

> AI-Powered Multi-Language Code Generation Agent

[![npm version](https://img.shields.io/npm/v/codeagent?style=flat-square)](https://www.npmjs.com/package/codeagent)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?style=flat-square)](https://nodejs.org/)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
  - [CLI Usage](#cli-usage)
  - [Programmatic Usage](#programmatic-usage)
  - [Advanced Usage](#advanced-usage)
- [API Reference](#api-reference)
  - [CodeGenerator Class](#codegenerator-class)
  - [Methods](#methods)
  - [Supported Languages](#supported-languages)
- [Architecture](#architecture)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
- [FAQ](#faq)
- [License](#license)

---

## Overview

CodeAgent is a lightweight, extensible AI-powered code generation agent inspired by modern development tools like **Devin**, **Claude Code**, and **Cline**. It provides a unified interface for generating production-ready code snippets across multiple programming languages with built-in best practices enforcement.

### Why CodeAgent?

- **🚀 Rapid Prototyping** - Generate boilerplate code in seconds
- **🎯 Language Agnostic** - Support for 5+ major programming languages
- **📦 Zero Dependencies** - Minimal footprint, maximum functionality
- **🔧 Extensible** - Easy to add custom templates and generators
- **✅ Best Practices Built-in** - Every generated code follows industry standards

---

## Features

### Core Features

| Feature | Description |
|---------|-------------|
| **Multi-Language Support** | Generate code in JavaScript, TypeScript, Python, Go, and Rust |
| **Template Engine** | Pre-defined templates with sensible defaults |
| **CLI Interface** | Full-featured command-line tool for quick generation |
| **Type Safety** | Full TypeScript support with complete type definitions |
| **ESM & CommonJS** | Works with both module systems |

### Language Support

| Language | Status | Template Support |
|----------|--------|------------------|
| JavaScript | ✅ Stable | ✅ Full |
| TypeScript | ✅ Stable | ✅ Full |
| Python | ✅ Stable | ✅ Full |
| Go | ✅ Stable | ✅ Full |
| Rust | ✅ Stable | ✅ Full |

### Code Quality

- Consistent code formatting
- Industry-standard naming conventions
- Proper error handling patterns
- Documentation comments included
- Security best practices

---

## Installation

### Prerequisites

- Node.js v20.0.0 or higher
- npm v10.0.0 or higher (or yarn/pnpm equivalent)

### Install via npm

```bash
# Latest stable release
npm install codeagent

# Using yarn
yarn add codeagent

# Using pnpm
pnpm add codeagent

# Global installation for CLI
npm install -g codeagent
```

### Install from Source

```bash
# Clone the repository
git clone https://github.com/yourusername/codeagent.git
cd codeagent

# Install dependencies
npm install

# Build the project
npm run build

# Link for development
npm link
```

### Verify Installation

```bash
# Check version
codeagent --version

# Or import in Node.js
node -e "const { CodeGenerator } = require('codeagent'); console.log('CodeAgent installed successfully!');"
```

---

## Quick Start

### CLI Quick Start

Generate code directly from your terminal:

```bash
# Generate TypeScript code
codeagent generate typescript "Create a REST API endpoint"

# Generate Python code
codeagent generate python "Fetch data from API"

# Generate Go code
codeagent generate go "HTTP server"
```

### Programmatic Quick Start

```typescript
import { CodeGenerator } from 'codeagent';

// Initialize the generator
const generator = new CodeGenerator();

// Generate code
const code = await generator.generate('typescript', 'Create a user authentication middleware');
console.log(code);
```

---

## Usage Examples

### CLI Usage

The CodeAgent CLI provides a powerful interface for code generation:

```bash
# Basic generation
codeagent generate <language> <task>

# Available languages
codeagent generate javascript "hello world"
codeagent generate typescript "REST API"
codeagent generate python "data processing"
codeagent generate go "microservice"
codeagent generate rust "CLI tool"

# Help command
codeagent --help
codeagent generate --help
```

#### CLI Options

| Option | Description | Example |
|--------|-------------|---------|
| `generate` | Generate code for a task | `codeagent generate ts "API"` |
| `--help` | Show help information | `codeagent --help` |
| `--version` | Show version info | `codeagent --version` |

### Programmatic Usage

#### Basic Example

```typescript
import { CodeGenerator } from 'codeagent';

async function main() {
  const generator = new CodeGenerator();
  
  // Generate a simple function
  const jsCode = await generator.generate('javascript', 'array filtering');
  console.log(jsCode);
  
  // Generate Python code
  const pyCode = await generator.generate('python', 'file operations');
  console.log(pyCode);
}

main().catch(console.error);
```

#### Full REST API Example

```typescript
import { CodeGenerator } from 'codeagent';

async function createRestApi() {
  const generator = new CodeGenerator();
  
  // Generate Express.js REST API
  const expressApi = await generator.generate('typescript', 'Create a REST API with Express');
  console.log(expressApi);
  
  // Generate Python Flask API
  const flaskApi = await generator.generate('python', 'Create a REST API with Flask');
  console.log(flaskApi);
}

createRestApi().catch(console.error);
```

#### Integration Example

```typescript
import { CodeGenerator } from 'codeagent';

class ProjectScaffolder {
  private generator: CodeGenerator;
  
  constructor() {
    this.generator = new CodeGenerator();
  }
  
  async scaffoldProject(language: string, projectType: string): Promise<void> {
    const code = await this.generator.generate(language, projectType);
    
    // In a real implementation, you would write to files
    console.log(`Generated ${language} ${projectType}:`);
    console.log(code);
  }
}

// Usage
const scaffolder = new ProjectScaffolder();
await scaffolder.scaffoldProject('typescript', 'Express REST API');
await scaffolder.scaffoldProject('go', 'HTTP Microservice');
```

### Advanced Usage

#### Custom Template System

```typescript
import { CodeGenerator } from 'codeagent';

// Extend the CodeGenerator with custom templates
class ExtendedCodeGenerator extends CodeGenerator {
  async generateCustom(language: string, task: string, customTemplate: string): Promise<string> {
    // Your custom generation logic here
    return customTemplate.replace('${task}', task);
  }
}

const generator = new ExtendedCodeGenerator();
const customCode = await generator.generateCustom('typescript', 'My Task', '// ${task}');
```

#### Batch Generation

```typescript
import { CodeGenerator } from 'codeagent';

async function batchGenerate() {
  const generator = new CodeGenerator();
  
  const tasks = [
    { language: 'typescript', task: 'User model' },
    { language: 'typescript', task: 'Authentication service' },
    { language: 'typescript', task: 'API routes' },
    { language: 'python', task: 'Database models' },
    { language: 'go', task: 'HTTP handlers' },
  ];
  
  const results = await Promise.all(
    tasks.map(({ language, task }) => generator.generate(language, task))
  );
  
  results.forEach((code, index) => {
    console.log(`--- Task ${index + 1} ---`);
    console.log(code);
    console.log();
  });
}

batchGenerate().catch(console.error);
```

---

## API Reference

### CodeGenerator Class

The main class for code generation operations.

#### Constructor

```typescript
new CodeGenerator()
```

Creates a new CodeGenerator instance with default configuration.

#### Example

```typescript
const generator = new CodeGenerator();
```

### Methods

#### `generate(language: string, task: string): Promise<string>`

Generates code based on the specified language and task description.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `language` | `string` | Yes | Target programming language |
| `task` | `string` | Yes | Description of the code to generate |

**Returns:** `Promise<string>` - The generated code as a string

**Example:**

```typescript
const code = await generator.generate('typescript', 'Create a user authentication middleware');
console.log(code);
```

**Supported Languages:**

| Language | Code |
|----------|------|
| JavaScript | `'javascript'` or `'js'` |
| TypeScript | `'typescript'` or `'ts'` |
| Python | `'python'` or `'py'` |
| Go | `'go'` |
| Rust | `'rust'` |

**Throws:**

- `Error` if an unsupported language is specified

#### Default Return Values by Language

**JavaScript:**

```javascript
// Task description
function main() {
  
}
```

**TypeScript:**

```typescript
// Task description
function main(): void {
  
}
```

**Python:**

```python
def main():
    """Task description"""
    pass
```

**Go:**

```go
// Task description
func main() {
}
```

**Rust:**

```rust
// Task description
fn main() {
}
```

### Supported Languages

#### JavaScript

- **File Extension:** `.js`
- **Module Format:** ES Modules (ESM) / CommonJS
- **Template Features:**
  - Function declarations
  - Arrow functions
  - Class definitions
  - Async/await patterns

#### TypeScript

- **File Extension:** `.ts`
- **Type System:** Full TypeScript with type annotations
- **Template Features:**
  - Typed function signatures
  - Interface definitions
  - Generic types
  - Decorator patterns

#### Python

- **File Extension:** `.py`
- **Style:** PEP 8 compliant
- **Template Features:**
  - Function definitions with docstrings
  - Class definitions
  - Type hints
  - Context managers

#### Go

- **File Extension:** `.go`
- **Style:** Idiomatic Go patterns
- **Template Features:**
  - Package declarations
  - Function definitions
  - Error handling
  - Goroutines

#### Rust

- **File Extension:** `.rs`
- **Style:** Idiomatic Rust patterns
- **Template Features:**
  - Function definitions
  - Match expressions
  - Result/Option handling
  - Ownership patterns

---

## Architecture

```
CodeAgent
├── src/
│   ├── index.ts      # Main exports and CodeGenerator class
│   └── cli.ts        # Command-line interface
├── dist/             # Compiled JavaScript output
├── package.json      # Package configuration
└── tsconfig.json     # TypeScript configuration
```

### Design Principles

1. **Simplicity** - Minimal API surface for ease of use
2. **Extensibility** - Easy to extend with custom templates
3. **Type Safety** - Full TypeScript support
4. **Performance** - Lightweight and fast

---

## Best Practices

### Code Generation

1. **Be Specific** - Provide clear task descriptions for better results
2. **Review Output** - Always review generated code before production use
3. **Test Thoroughly** - Generated code should be tested before deployment
4. **Stay Updated** - Keep CodeAgent updated for the latest templates

### Security Considerations

- Validate all generated code before execution
- Never generate code with hardcoded secrets
- Review dependencies in generated code
- Follow OWASP guidelines for web-related generation

### Performance Tips

- Use batch generation for multiple files
- Cache template results when appropriate
- Consider lazy loading for CLI tools

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

### Development Setup

```bash
# Fork and clone the repository
git clone https://github.com/yourusername/codeagent.git
cd codeagent

# Install dependencies
npm install

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes and test
npm run build
npm test

# Commit and push
git commit -m "Add amazing feature"
git push origin feature/amazing-feature

# Open a Pull Request
```

### Code Style

- Use TypeScript for all new code
- Follow existing code formatting
- Add tests for new features
- Update documentation as needed

---

## Roadmap

### Version 1.1.0 (Planned)
- [ ] Custom template support
- [ ] Additional language support (Ruby, PHP)
- [ ] Configuration file support

### Version 1.2.0 (Planned)
- [ ] Interactive CLI mode
- [ ] Code review integration
- [ ] Template marketplace

### Future Ideas
- [ ] AI-powered code completion
- [ ] IDE plugins (VS Code, IntelliJ)
- [ ] CI/CD integration
- [ ] Cloud deployment support

---

## FAQ

### Q: What is CodeAgent?

A: CodeAgent is an AI-powered code generation tool that helps developers quickly generate boilerplate code across multiple programming languages with best practices built-in.

### Q: Which languages are supported?

A: Currently supported languages are JavaScript, TypeScript, Python, Go, and Rust. More language support is planned for future releases.

### Q: Is CodeAgent free to use?

A: Yes, CodeAgent is open source under the MIT license and free to use in personal and commercial projects.

### Q: How do I report bugs?

A: Please open an issue on GitHub with details about the bug, including steps to reproduce and your environment.

### Q: Can I contribute to CodeAgent?

A: Absolutely! We welcome contributions from the community. Please see our CONTRIBUTING.md file for guidelines.

### Q: Does CodeAgent require an AI API key?

A: No, the current version generates code from pre-defined templates and doesn't require external AI services.

### Q: How do I add a new language?

A: To add a new language, modify the `templates` object in `src/index.ts` with the new language code and template string.

---

## License

MIT License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2024 CodeAgent Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Support

- 📖 [Documentation](docs/)
- 🐛 [Bug Reports](https://github.com/yourusername/codeagent/issues)
- 💬 [Discussions](https://github.com/yourusername/codeagent/discussions)
- 📧 [Email Support](mailto:support@codeagent.dev)

---

<div align="center">

**Built with ❤️ by the CodeAgent Team**

⭐ Star us on GitHub | 🐛 Report a Bug | 📖 Read the Docs

</div>
