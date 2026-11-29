import React, { Component, ReactNode } from 'react';
import { logSevereError } from '../../utils/logging';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    // Update state so the next render shows the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error("Uncaught error:", error, errorInfo);
    logSevereError(`Application Crashed! error:${console.error}`,'ErrorBoundary.tsx','componentDidCatch');
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <> 
      {/* <Navbar></Navbar> */}
        <div className=''>
            <div className="header-bottom">
                <div className="container">
                    <div className="header-wrapper">
                        <div className="logo" >
                        <a href='/'> <img src="/images/logo/acme-invest-logo.svg" alt="logo" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className=' text-center' style={{marginTop:'20%'}}>
            <h6 className='text-center'>Something went wrong! please try again later.</h6>
            <a href='/'><button >Go to home</button></a>
        </div>
        </>
        ;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
