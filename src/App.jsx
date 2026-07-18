/**
 * =====================================================
 * ROOT APP COMPONENT
 * =====================================================
 * Entry point for the application
 * Wraps entire app with:
 * - ErrorBoundary: Catches React errors
 * - AppProvider: Global state management
 * - Routes: Application routing
 *
 * EXECUTION FLOW:
 * 1. App mounts
 * 2. ErrorBoundary wraps everything
 * 3. AppProvider makes global state available
 * 4. AppRouter renders page routes
 * =====================================================
 */

import AppRouter from './routes/AppRouter';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import { AppProvider } from './contexts/AppContext';

const App = () => (
  <ErrorBoundary>
    <AppProvider>
      <AppRouter />
    </AppProvider>
  </ErrorBoundary>
);

export default App;
