import "../styles/MessageInput.css";

function MessageInput() {
    return (
        <div className="message-input">

            <input
                type="text"
                placeholder="Type your message..."
            />

            <button>
                Send
            </button>

        </div>
    );
}

export default MessageInput;