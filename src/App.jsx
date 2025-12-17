import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Login from "@/pages/Auth/Login";
// import Register from "@/pages/Auth/Register";
// import Home from "@/pages/Home";

// import DefaultLayout from "@/layouts/DefaultLayout";
// import AuthLayout from "@/layouts/AuthLayout";

// import { HOCDemo } from "@/pages/HOCDemo";
// import RenderPropsDemo from "./pages/RenderPropsDemo";

import Home from "./pages/Home";
import { lazy } from "react";
import Sentry from "@/pages/Sentry";

const PropKey = lazy(() => import("@/pages/PropKey"));
const Counter = lazy(() => import("@/pages/Counter"));
const Error = lazy(() => import("@/pages/TestError"));

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/prop-key" element={<PropKey />} />
                <Route path="/counter" element={<Counter />} />
                <Route path="/test-error" element={<Error />} />
                <Route path="/sentry" element={<Sentry />} />
            </Routes>
        </BrowserRouter>
    );
}
