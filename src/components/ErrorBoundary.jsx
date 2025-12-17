import React from "react";
import * as Sentry from "@sentry/react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        Sentry.captureException(error);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: 20 }}>
                    <h2>Something went wrong</h2>
                    <p>Vui lòng liên hệ hỗ trợ:</p>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
