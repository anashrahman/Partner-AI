type ButtonProps = {
    text: string;
};

function Button({ text }: ButtonProps) {
    return (
        <button
            style={{
                padding: "12px 20px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "#2563eb",
                color: "white",
                cursor: "pointer",
                fontSize: "16px",
            }}
        >
            {text}
        </button>
    );
}

export default Button;