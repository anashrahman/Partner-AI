import { useNavigate } from "react-router-dom";
import "../styles/ChooseGoal.css";

function ChooseGoal() {
    const navigate = useNavigate();

    return (
        <div className="goal-page">
            <h1>🎯 What do you want to do?</h1>

            <p>
                Choose your goal and Partner AI will personalize your experience.
            </p>

            <div className="goal-buttons">
                <button onClick={() => navigate("/business-selector")}>
                    🚀 Start a New Business
                </button>

                <button onClick={() => navigate("/business-selector")}>
                    📈 Manage Existing Business
                </button>

                <button onClick={() => navigate("/business-selector")}>
                    🎥 Grow as a Content Creator
                </button>
            </div>
        </div>
    );
}

export default ChooseGoal;