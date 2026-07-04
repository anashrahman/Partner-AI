import { createBrowserRouter, Navigate } from "react-router-dom";
import type { ReactNode } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Finance from "./pages/Finance";
import AIInsights from "./pages/AIInsights";
import AIChat from "./pages/AIChat";
import BusinessSelector from "./pages/BusinessSelector";
import BusinessSetupWizard from "./pages/BusinessSetupWizard";
import MyBusinesses from "./pages/MyBusinesses";

// Temporary AI Analysis Page
function Analysis() {
    return (
        <div
            style={{
                padding: "40px",
                fontSize: "28px",
                fontWeight: "bold",
            }}
        >
            🤖 AI Analysis
            <br />
            <br />
            Coming Soon...
        </div>
    );
}

function ProtectedRoute({
    children,
}: {
    children: ReactNode;
}) {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/login" replace />,
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/business-selector",
        element: (
            <ProtectedRoute>
                <BusinessSelector />
            </ProtectedRoute>
        ),
    },
    {
        path: "/setup",
        element: (
            <ProtectedRoute>
                <BusinessSetupWizard />
            </ProtectedRoute>
        ),
    },
    {
        path: "/businesses",
        element: (
            <ProtectedRoute>
                <MyBusinesses />
            </ProtectedRoute>
        ),
    },
    {
        path: "/dashboard",
        element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        ),
    },
    {
        path: "/finance",
        element: (
            <ProtectedRoute>
                <Finance />
            </ProtectedRoute>
        ),
    },
    {
    path: "/ai-insights",
    element: <AIInsights />,
},
    {
        path: "/ai-chat",
        element: (
            <ProtectedRoute>
                <AIChat />
            </ProtectedRoute>
        ),
    },
    {
        path: "/analysis",
        element: (
            <ProtectedRoute>
                <Analysis />
            </ProtectedRoute>
        ),
    },
    {
        path: "*",
        element: (
            <div
                style={{
                    padding: "40px",
                    fontSize: "30px",
                    fontWeight: "bold",
                }}
            >
                ❌ 404 - Page Not Found
            </div>
        ),
    },
]);

export default router;