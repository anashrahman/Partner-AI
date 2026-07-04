import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Building2,
    DollarSign,
    Bot,
    MessageSquare,
    LogOut,
} from "lucide-react";

import "../styles/Sidebar.css";

function Sidebar() {

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";

    }

    return (

        <aside className="sidebar">

            <h2 className="logo">
                🤖 Partner AI
            </h2>

            <nav>

                <NavLink to="/dashboard">
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>

                <NavLink to="/businesses">
                    <Building2 size={20} />
                    Businesses
                </NavLink>

                <NavLink to="/finance">
                    <DollarSign size={20} />
                    Finance
                </NavLink>
                <li>

    <NavLink to="/ai-insights">

        🤖 AI Insights

    </NavLink>

</li>

                <NavLink to="/ai-chat">
                    <MessageSquare size={20} />
                    AI Chat
                </NavLink>

                <NavLink to="/analysis">
                    <Bot size={20} />
                    AI Analysis
                </NavLink>

            </nav>

            <button
                className="logout-btn"
                onClick={logout}
            >
                <LogOut size={18} />
                Logout
            </button>

        </aside>

    );

}

export default Sidebar;