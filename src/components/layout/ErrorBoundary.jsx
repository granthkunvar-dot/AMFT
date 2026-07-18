import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service here
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI for fatal errors
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
          <span className="material-symbols-outlined text-6xl text-error mb-4">error</span>
          <h2 className="text-xl font-bold text-on-surface mb-2">Something went wrong.</h2>
          <p className="text-sm text-on-surface-variant mb-6 max-w-md">
            The application encountered an unexpected error. Please refresh the page or contact the system administrator.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm"
          >
            Refresh Page
          </button>
          
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-8 text-left bg-surface-variant p-4 rounded-lg w-full max-w-2xl overflow-auto text-xs text-on-surface font-mono">
              <summary className="cursor-pointer font-bold mb-2">Error Details (Dev Only)</summary>
              <pre>{this.state.error && this.state.error.toString()}</pre>
              <pre className="mt-2 text-on-surface-variant">{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
