import "../styles/Planner.css";

function Files() {
    return (
        <div className="planner-page">
            <h1>🚀 AI Business Planner</h1>

            <p>
                Tell Partner AI about your idea and get a complete business roadmap.
            </p>

            <div className="planner-form">
                <input type="text" placeholder="Business Idea (Example: Coffee Shop)" />

                <input type="text" placeholder="City" />

                <input type="text" placeholder="Budget (₹)" />

                <input type="text" placeholder="Experience (Beginner / Intermediate / Expert)" />

                <button>Generate Business Roadmap</button>
            </div>

            <div className="planner-result">
                <h2>📋 AI Roadmap</h2>

                <ul>
                    <li>✔ Market Research</li>
                    <li>✔ Business Registration</li>
                    <li>✔ Budget Planning</li>
                    <li>✔ Marketing Strategy</li>
                    <li>✔ Hiring Plan</li>
                    <li>✔ 90-Day Growth Roadmap</li>
                </ul>
            </div>
        </div>
    );
}

export default Files;