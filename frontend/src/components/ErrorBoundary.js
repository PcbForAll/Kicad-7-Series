import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log error but don't block the app
    console.error('ErrorBoundary caught:', error, errorInfo);
    
    // Suppress ResizeObserver errors
    if (
      error.message?.includes('ResizeObserver') ||
      error.message?.includes('resize')
    ) {
      // Reset error state for harmless resize errors
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      // Only show error UI for non-ResizeObserver errors
      if (
        !this.state.error.message?.includes('ResizeObserver') &&
        !this.state.error.message?.includes('resize')
      ) {
        return (
          <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
            <Card className="max-w-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
                    <p className="text-gray-600 mb-4">
                      We encountered an unexpected error. Please try refreshing the page.
                    </p>
                    <Button
                      onClick={() => {
                        this.setState({ hasError: false, error: null });
                        window.location.reload();
                      }}
                      className="bg-sky-600 hover:bg-sky-700"
                    >
                      Refresh Page
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      }
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
