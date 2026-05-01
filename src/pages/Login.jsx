import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate, Link } from 'react-router-dom';
import './login.css';

export default function Login() {
    const { login, loading, error } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleLogin() {
        if (!email || !password) return alert("Please fill in all fields.");
        const success = await login(email, password);
        if (success) navigate("/");
    }

    return (
        <div className="login-container">
            <h2>Login</h2>

            {error && <p className="error-text">{error}</p>}

            <div>
                <label>Email</label>
                <input
                    type="email"
                    placeholder="example@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Password</label>
                <input
                    type="password"
                    placeholder="**********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            <button onClick={handleLogin} disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>

            <p className="login-footer">
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}