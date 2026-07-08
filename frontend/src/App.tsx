import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AIAnalysisPage from "./pages/AIAnalysis";

import BusinessSetupWizard from "./pages/BusinessSetupWizard";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
    path="/ai-analysis"
    element={<AIAnalysisPage />}
/>

                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/setup"
                    element={<BusinessSetupWizard />}
                />

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;