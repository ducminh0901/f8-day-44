import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store.js";
import * as Sentry from "@sentry/react";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { Suspense } from "react";

Sentry.init({
    dsn: "https://abf1bfb59a0b5f3b9fc04f34b3ada093@o4510533685215232.ingest.us.sentry.io/4510533728600064",
    // Setting this option to true will send default PII data to Sentry.
    // For example, automatic IP address collection on events
    sendDefaultPii: true,
    integrations: [Sentry.replayIntegration()],
    // Session Replay
    replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
    replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
});

function Loading() {
    return <div>Loading...</div>;
}

createRoot(document.getElementById("root")).render(
    <ErrorBoundary>
        <ReduxProvider store={store}>
            <Suspense fallback={<Loading />}>
                <App />
            </Suspense>
        </ReduxProvider>
    </ErrorBoundary>
);
