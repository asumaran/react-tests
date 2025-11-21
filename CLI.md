# CLI for Creating React Exercises

This project includes an interactive CLI to automate the creation of new React exercises.

## Usage

### Method 1: Local script (recommended)

```bash
npm run create
```

### Method 2: npx (no additional setup)

```bash
npx . create
```

## Features

The CLI will guide you through an interactive wizard that:

1. **Asks for the exercise name** (e.g., "useReducer", "custom hook")
2. **Generates the sidebar label** (optional, auto-generated if left empty)
3. **Lets you choose a template:**
   - **Basic**: Empty basic component
   - **With Hooks**: Includes section for custom hooks with comments
4. **Option to open in VSCode automatically**

## What it does automatically

- Creates the component directory in `src/components/ExerciseName`
- Generates the `index.tsx` file with the selected template
- Updates `routes.json` with the new entry
- Regenerates `src/routesConfig.ts` automatically
- Validates that a component with that name doesn't already exist
- Opens the file in VSCode (optional)

## System Structure

### `routes.json`
Simple configuration file containing all routes:

```json
[
  {
    "label": "Counter",
    "componentPath": "@/components/counter"
  },
  {
    "label": "useReducer",
    "componentPath": "./components/UseReducer"
  }
]
```

### `src/routesConfig.ts` (AUTO-GENERATED)
**DO NOT EDIT MANUALLY** - This file is automatically regenerated from `routes.json`.

To add a new route:
1. Use the CLI: `npm run create`
2. Or manually edit `routes.json` and run: `npm run generate:routes`

## Available Scripts

```bash
# Create new exercise (interactive CLI)
npm run create

# Regenerate routesConfig.ts from routes.json
npm run generate:routes
```

## Examples

### Create a basic exercise

```bash
$ npm run create
┌   Create React Exercise
│
◆  Exercise name?
│  useLocalStorage
│
◆  Label for sidebar? (leave empty to auto-generate)
│  useLocalStorage
│
◆  Choose a template
│  ● Basic
│
◆  Open in VSCode after creation?
│  Yes
│
└  Happy coding!
```

This will create:
- `src/components/UseLocalStorage/index.tsx`
- Add the entry in `routes.json`
- Regenerate `routesConfig.ts`
- Open the file in VSCode

## Available Templates

### Basic
Empty basic component:
```tsx
const ComponentName = () => {
  return (
    <div>
      <h1>ComponentName</h1>
      {/* Your code here */}
    </div>
  );
};

export default ComponentName;
```

### With Hooks
Includes structure for developing custom hooks:
```tsx
import { useState } from 'react';

/**
 * ComponentName Exercise
 *
 * TODO: Describe the objective of this exercise
 */

// Custom Hooks
// ---------------------

// Add your custom hooks here

// Component
// ---------------------

const ComponentName = () => {
  const [state, setState] = useState();

  return (
    <div>
      <h1>ComponentName</h1>
      {/* Your code here */}
    </div>
  );
};

export default ComponentName;
```

## Typical Workflow

1. Run `npm run create`
2. Answer the wizard questions
3. The CLI creates all necessary files
4. It opens automatically in VSCode (if you chose to)
5. Start coding!

## Troubleshooting

### "Component already exists"
The CLI validates duplicate names. If you see this error, the component already exists in `src/components/`.

### Error opening VSCode
If the CLI cannot open VSCode automatically, verify that the `code` command is available in your PATH. You can configure it from VSCode: `Cmd+Shift+P` → "Install 'code' command in PATH"

### Error generating routes
If you see errors when running `npm run generate:routes`, verify that `routes.json` is valid JSON.

## More Information

- The CLI uses [@clack/prompts](https://github.com/natemoo-re/clack) for the interactive wizard
- Names are automatically converted to PascalCase
- Labels are used to generate routes (e.g., "useReducer" → "/usereducer")
