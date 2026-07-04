import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home">
            <div className="hero-section">
                <h1>🤖 Partner AI</h1>

                <h2>One AI. Every Business.</h2>

                <p>
                    Start, Manage and Grow your Business with the power of Artificial
                    Intelligence.
                </p>

                <button
                    className="start-btn"
                    onClick={() => navigate("/setup")}
                >
                    🚀 Get Started
                </button>
            </div>
        </div>
    );
}

export default Home;