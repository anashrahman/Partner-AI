import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleRegister() {
        try {
            const result = await registerUser({
                full_name: fullName,
                email,
                password,
            });

            if (result.user_id) {
                alert("Registration Successful!");

                navigate("/login");
            } else {
                alert(result.detail || "Registration Failed");
            }
        } catch (error) {
            console.error(error);
            alert("Unable to connect to backend.");
        }
    }

    return (
        <div className="login-page">

            <h1>🤖 Partner AI Register</h1>

            <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleRegister}>
                Create Account
            </button>

            <br />
            <br />

            <button onClick={() => navigate("/login")}>
                Already have an account?
            </button>

        </div>
    );
}

export default Register;