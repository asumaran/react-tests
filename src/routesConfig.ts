// ⚠️ THIS FILE IS AUTO-GENERATED - DO NOT EDIT MANUALLY
// To add a new route, either:
// 1. Use the CLI: npm run create
// 2. Edit routes.json and run: npm run generate:routes

import Index from './components/index';
import Counter from '@/components/counter';
import ControlledInput from '@/components/controlledInput';
import FilteredList from '@/components/filteredList';
import ThemeToggle from '@/components/themeToggle';
import Fetch from '@/components/fetch';
import Tabs from '@/components/tabs';
import Accordion from '@/components/Accordion';
import ProgressBar from '@/components/ProgressBar';
import ClickAnywhere from '@/components/ClickAnywhere';
import UseCounter from '@/components/UseCounter';
import UseCycle from '@/components/UseCycle';
import MortgageCalculator from '@/components/MortgageCalculator';
import Suspense from '@/components/Suspense';
import UseArrayPage from '@/components/UseArrayPage';
import UseDebouncePage from '@/components/UseDebouncePage';
import UseSetPage from '@/components/UseSetPage';
import UseTimeoutPage from '@/components/UseTimeoutPage';
import UseWindowSizePage from '@/components/UseWindowSizePage';
import UseDataTablePage from '@/components/UseDataTablePage';
import TodoListPage from '@/components/TodoListPage';
import UseBooleanPage from '@/components/UseBooleanPage';
import Usedefault from '@/components/Usedefault';
import Usecounter2 from '@/components/Usecounter2';
import Usestatewithreset from '@/components/Usestatewithreset';
import Usemap from '@/components/Usemap';
import { createRoutesWithPaths } from './lib/createRoutesWithPaths';

const routesConfig = [
  { label: 'Counter', component: Counter },
  { label: 'Controlled Input', component: ControlledInput },
  { label: 'Filtered List', component: FilteredList },
  { label: 'Theme Toggle', component: ThemeToggle },
  { label: 'Fetch', component: Fetch },
  { label: 'Tabs', component: Tabs },
  { label: 'Accordion', component: Accordion },
  { label: 'Progress Bar', component: ProgressBar },
  { label: 'Click Anywhere', component: ClickAnywhere },
  { label: 'useCounter', component: UseCounter },
  { label: 'useCycle', component: UseCycle },
  { label: 'Mortgage Calculator', component: MortgageCalculator },
  { label: 'Suspense', component: Suspense },
  { label: 'useArray', component: UseArrayPage },
  { label: 'useDebounce', component: UseDebouncePage },
  { label: 'useSet', component: UseSetPage },
  { label: 'useTimeout', component: UseTimeoutPage },
  { label: 'useWindowSize', component: UseWindowSizePage },
  { label: 'dataTable', component: UseDataTablePage },
  { label: 'TodoList', component: TodoListPage },
  { label: 'UseBoolean', component: UseBooleanPage },
  { label: 'Usedefault', component: Usedefault },
  { label: 'Usecounter2', component: Usecounter2 },
  { label: 'Usestatewithreset', component: Usestatewithreset },
  { label: 'Usemap', component: Usemap },
];

// Apply path transformation
const routesWithPaths = createRoutesWithPaths(routesConfig);

export default [
  { path: '/', label: 'Home', component: Index },
  ...routesWithPaths,
] as const;
// "as const" preserves exact string literals for type-safe routing
