export const templates = {
  basic: (componentName: string) => `const ${componentName} = () => {
  return (
    <div>
      <h1>${componentName}</h1>
      {/* Your code here */}
    </div>
  );
};

export default ${componentName};
`,

  withHooks: (componentName: string) => `import { useState } from 'react';

/**
 * ${componentName} Exercise
 *
 * TODO: Describe the objective of this exercise
 */

// Custom Hooks
// ---------------------

// Add your custom hooks here

// Component
// ---------------------

const ${componentName} = () => {
  const [state, setState] = useState();

  return (
    <div>
      <h1>${componentName}</h1>
      {/* Your code here */}
    </div>
  );
};

export default ${componentName};
`,
};

export type TemplateType = keyof typeof templates;
