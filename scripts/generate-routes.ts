#!/usr/bin/env tsx

import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

interface RouteConfig {
  label: string;
  componentPath: string;
}

function generateRoutesConfig() {
  const routesJsonPath = join(process.cwd(), 'routes.json');
  const outputPath = join(process.cwd(), 'src', 'routesConfig.ts');

  // Read routes.json
  const routesData: RouteConfig[] = JSON.parse(readFileSync(routesJsonPath, 'utf-8'));

  // Generate imports
  const imports: string[] = [];
  const routeEntries: string[] = [];
  const componentNames: string[] = [];

  routesData.forEach((route) => {
    // Extract component name from path
    const pathParts = route.componentPath.split('/');
    let componentName = pathParts[pathParts.length - 1];

    // Ensure PascalCase for component names
    componentName = componentName.charAt(0).toUpperCase() + componentName.slice(1);

    componentNames.push(componentName);

    // Generate import statement
    imports.push(`import ${componentName} from '${route.componentPath}';`);

    // Generate route entry
    routeEntries.push(`  { label: '${route.label}', component: ${componentName} },`);
  });

  // Add the Index component import
  imports.unshift(`import Index from './components/index';`);
  imports.push(`import { createRoutesWithPaths } from './lib/createRoutesWithPaths';`);

  // Generate the complete file content
  const fileContent = `// ⚠️ THIS FILE IS AUTO-GENERATED - DO NOT EDIT MANUALLY
// To add a new route, either:
// 1. Use the CLI: npm run create
// 2. Edit routes.json and run: npm run generate:routes

${imports.join('\n')}

const routesConfig = [
${routeEntries.join('\n')}
];

// Apply path transformation
const routesWithPaths = createRoutesWithPaths(routesConfig);

export default [
  { path: '/', label: 'Home', component: Index },
  ...routesWithPaths,
] as const;
// "as const" preserves exact string literals for type-safe routing
`;

  // Write the generated file
  writeFileSync(outputPath, fileContent, 'utf-8');
  console.log('✅ routesConfig.ts generated successfully!');
}

generateRoutesConfig();
