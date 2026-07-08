import { useState } from "react";
import { sendMessage } from "../services/api";
import "../styles/AIChat.css";

interface Message {
    sender: "user" | "ai";
    text: string;
}

function AIChat() {

    const [messages, setMessages] = useState<Message[]>([
        {
            sender: "ai",
            text: "👋 Hello! I am Partner AI. How can I help your business today?",
        },
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSend() {

        if (!input.trim()) return;

        const businessId = Number(
            localStorage.getItem("businessId")
        );

        if (!businessId) {

            alert("Please select a business first.");

            return;

        }

        const userMessage = input;

        setMessages((prev) => [
            ...prev,
            {
                sender: "user",
                text: userMessage,
            },
        ]);

        setInput("");

        setLoading(true);

        try {

            const result = await sendMessage(
                userMessage,
                businessId
            );

            setMessages((prev) => [
                ...prev,
                {
                    sender: "ai",
                    text: result.reply,
                },
            ]);

        } catch (error) {

            console.error(error);

            setMessages((prev) => [
                ...prev,
                {
                    sender: "ai",
                    text: "❌ Unable to connect to Partner AI.",
                },
            ]);

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="chat-page">

            <h1>🤖 Partner AI Assistant</h1>

            <div className="chat-box">

                {messages.map((msg, index) => (

                    <div
                        key={index}
                        className={msg.sender}
                    >
                        {msg.text}
                    </div>

                ))}

                {loading && (

                    <div className="ai">

                        🤖 Thinking...

                    </div>

                )}

            </div>

            <div className="chat-input">

                <input
                    value={input}
                    onChange={(e) =>
                        setInput(e.target.value)
                    }
                    placeholder="Ask anything about your business..."
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            handleSend();

                        }

                    }}
                />

                <button
                    onClick={handleSend}
                >
                    Send
                </button>

            </div>

        </div>

    );

}

export default AIChat;