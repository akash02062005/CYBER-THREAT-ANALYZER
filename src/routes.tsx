import Dashboard from './pages/Dashboard';
import RulesPage from './pages/RulesPage';
import TelemetryPage from './pages/TelemetryPage';
import ResultsPage from './pages/ResultsPage';
import SecurityAdvisorPage from './pages/SecurityAdvisorPage';
import ThreatSearchPage from './pages/ThreatSearchPage';
import SecurityNewsPage from './pages/SecurityNewsPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/',
    element: <Dashboard />
  },
  {
    name: 'Rules',
    path: '/rules',
    element: <RulesPage />
  },
  {
    name: 'Telemetry',
    path: '/telemetry',
    element: <TelemetryPage />
  },
  {
    name: 'Results',
    path: '/results',
    element: <ResultsPage />
  },
  {
    name: 'AI Advisor',
    path: '/advisor',
    element: <SecurityAdvisorPage />
  },
  {
    name: 'Threat Search',
    path: '/threat-search',
    element: <ThreatSearchPage />
  },
  {
    name: 'Security News',
    path: '/news',
    element: <SecurityNewsPage />
  }
];

export default routes;
