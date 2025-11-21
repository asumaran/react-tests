#!/usr/bin/env tsx

import * as p from '@clack/prompts';
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';
import pc from 'picocolors';
import { templates, type TemplateType } from './templates';

interface RouteConfig {
  label: string;
  componentPath: string;
}

function toPascalCase(str: string): string {
  return str
    .split(/[\s-_]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

async function main() {
  console.clear();

  p.intro(pc.bgCyan(pc.black(' Create React Exercise ')));

  const answers = await p.group(
    {
      name: () =>
        p.text({
          message: 'Exercise name?',
          placeholder: 'useReducer',
          validate: (value) => {
            if (!value) return 'Please enter a name';
            const pascalName = toPascalCase(value);
            const componentPath = join(process.cwd(), 'src', 'components', pascalName);
            if (existsSync(componentPath)) {
              return `Component "${pascalName}" already exists!`;
            }
          },
        }),

      label: () =>
        p.text({
          message: 'Label for sidebar? (leave empty to auto-generate)',
          placeholder: 'optional',
        }),

      template: () =>
        p.select({
          message: 'Choose a template',
          options: [
            { value: 'basic', label: 'Basic', hint: 'Empty component' },
            { value: 'withHooks', label: 'With Hooks', hint: 'Includes custom hooks section' },
          ],
        }),

      openInVscode: () =>
        p.confirm({
          message: 'Open in VSCode after creation?',
          initialValue: true,
        }),
    },
    {
      onCancel: () => {
        p.cancel('Operation cancelled');
        process.exit(0);
      },
    }
  );

  const pascalName = toPascalCase(answers.name as string);
  const label = (answers.label as string) || pascalName;
  const template = answers.template as TemplateType;
  const openInVscode = answers.openInVscode as boolean;

  const spinner = p.spinner();
  spinner.start('Creating exercise...');

  try {
    // 1. Create component directory
    const componentPath = join(process.cwd(), 'src', 'components', pascalName);
    mkdirSync(componentPath, { recursive: true });

    // 2. Create index.tsx
    const indexPath = join(componentPath, 'index.tsx');
    writeFileSync(indexPath, templates[template](pascalName), 'utf-8');

    // 3. Update routes.json
    const routesJsonPath = join(process.cwd(), 'routes.json');
    const routesData: RouteConfig[] = JSON.parse(readFileSync(routesJsonPath, 'utf-8'));

    routesData.push({
      label,
      componentPath: `@/components/${pascalName}`,
    });

    writeFileSync(routesJsonPath, JSON.stringify(routesData, null, 2) + '\n', 'utf-8');

    // 4. Regenerate routesConfig.ts
    execSync('npm run generate:routes', { stdio: 'pipe' });

    spinner.stop('Exercise created successfully!');

    // 5. Show summary
    p.note(
      [
        `${pc.cyan('Component:')} src/components/${pascalName}/index.tsx`,
        `${pc.cyan('Label:')} ${label}`,
        `${pc.cyan('Route:')} /${label.toLowerCase().replace(/\s+/g, '-')}`,
      ].join('\n'),
      'Created files'
    );

    // 6. Open in VSCode
    if (openInVscode) {
      try {
        execSync(`code "${indexPath}"`, { stdio: 'pipe' });
        p.log.success('Opened in VSCode');
      } catch (error) {
        p.log.warn('Could not open VSCode automatically');
      }
    }

    p.outro(pc.green('Happy coding! 🚀'));
  } catch (error) {
    spinner.stop('Failed to create exercise');
    p.log.error(error instanceof Error ? error.message : 'Unknown error occurred');
    process.exit(1);
  }
}

main().catch(console.error);
