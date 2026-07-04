import "../styles/Chat.css";

function Chat() {
    return (
        <div className="chat-page">

            <h1>🤖 AI Business Advisor</h1>

            <p>
                Ask anything about your business and Partner AI will help you.
            </p>

            <div className="chat-box">

                <div className="ai-message">
                    👋 Hello! I'm your AI Business Advisor.
                    <br /><br />
                    I can help you with:
                    <br />
                    • Business Growth
                    <br />
                    • Marketing
                    <br />
                    • Finance
                    <br />
                    • Inventory
                    <br />
                    • Hiring
                    <br />
                    • Business Roadmap
                </div>

            </div>

            <div className="chat-input">

                <input
                    type="text"
                    placeholder="Ask your business question..."
                />

                <button>
                    Send
                </button>

            </div>

        </div>
    );
}

export default Chat;