/**
 * =====================================================
 * ERROR BOUNDARY COMPONENT
 * =====================================================
 * Catches React component errors and prevents crashes
 * Displays fallback UI when errors occur
 * Logs errors for debugging
 *
 * USAGE: Wrap App component with ErrorBoundary
 *
 * WHY: Prevents white-screen of death, graceful error handling
 * HOW: Class component using componentDidCatch lifecycle
 * =====================================================
 */

import { Component } from 'react';

import logger from '../../../utils/logger';

import './ErrorBoundary.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    this.setState((prevState) => ({
      error,
      errorInfo,
      errorCount: prevState.errorCount + 1,
    }));

    logger.error('ErrorBoundary caught error:', {
      error: error.toString(),
      componentStack: errorInfo.componentStack,
    });
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });

    logger.info('Error boundary retry triggered');
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    const { children } = this.props;
    const { hasError, error, errorInfo, errorCount } = this.state;

    if (!hasError) {
      return children;
    }

    return (
      <div className="error-boundary">
        <div className="error-boundary__container">
          <div className="error-boundary__icon">⚠️</div>

          <h1 className="error-boundary__title">Something went wrong</h1>

          <p className="error-boundary__message">
            We're sorry! An unexpected error occurred. Our team has been notified.
          </p>

          {import.meta.env.DEV && (
            <details className="error-boundary__details">
              <summary>Error Details (Development Only)</summary>

              <pre className="error-boundary__error">{error?.toString()}</pre>

              <pre className="error-boundary__stack">{errorInfo?.componentStack}</pre>
            </details>
          )}

          <div className="error-boundary__actions">
            <button
              type="button"
              className="error-boundary__button error-boundary__button--primary"
              onClick={this.handleRetry}
            >
              Try Again
            </button>

            <button
              type="button"
              className="error-boundary__button error-boundary__button--secondary"
              onClick={this.handleGoHome}
            >
              Go Home
            </button>
          </div>

          {errorCount > 3 && (
            <p className="error-boundary__warning">
              This error has occurred multiple times. Please refresh the page or clear your browser
              cache.
            </p>
          )}
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
