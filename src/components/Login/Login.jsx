
import { useContext, useState } from "react";
import "./Login.css";
import { Context } from "../../context/Context";

const Login = () => {
    const { login } = useContext(Context);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email && password) {
            login(email, password);
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Welcome Back</h2>
                <p>Sign in to continue to Gemini Clone</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login
