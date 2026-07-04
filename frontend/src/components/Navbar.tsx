import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    }

    return (

        <header className="navbar">

            {/* Empty left side to avoid duplicate logo */}
            <div className="navbar-left"></div>

            <div className="navbar-right">

                <input
                    className="search-box"
                    type="text"
                    placeholder="Search..."
                />

                <span className="user-name">
                    👤 {user.name || "User"}
                </span>

                <button
                    className="settings-btn"
                    title="Settings"
                >
                    ⚙
                </button>

                <button
                    className="navbar-logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </header>

    );

}

export default Navbar;