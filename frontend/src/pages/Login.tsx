import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, getBusinesses } from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {

            navigate("/dashboard");

        }

    }, [navigate]);

    async function handleLogin() {

        try {

            const result: any = await loginUser({
                email,
                password,
            });

            if (!result.access_token) {

                alert(result.detail || "Login Failed");

                return;

            }

            localStorage.setItem(
                "token",
                result.access_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            alert("✅ Login Successful!");

            const businesses: any =
                await getBusinesses();

            if (

                businesses.success &&

                Array.isArray(
                    businesses.data
                ) &&

                businesses.data.length > 0

            ) {

                navigate("/dashboard");

            } else {

                navigate("/business-selector");

            }

        } catch (error) {

            console.error(error);

            alert(
                "❌ Unable to connect to backend."
            );

        }

    }

    return (

        <div className="login-page">

            <h1>

                🤖 Partner AI Login

            </h1>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                onClick={handleLogin}
            >

                Login

            </button>

            <br />

            <br />

            <button
                onClick={() =>
                    navigate("/register")
                }
            >

                Create New Account

            </button>

        </div>

    );

}

export default Login;