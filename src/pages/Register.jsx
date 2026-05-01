import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import './login.css';  // reuse the same CSS, same look

export default function Register() {
    const { register, loading, error } = useAuth();
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleRegister() {
        if (!name || !email || !password || !username) return alert("Please fill in all fields.");
        const success = await register(name, username,  email, password);
        if (success) navigate("/");
    }

    return (
        <div className="login-container">
            <h2>Create Account</h2>

            {error && <p className="error-text">{error}</p>}

            <div>
                <label>Name</label>
                <input
                    type="text"
                    placeholder="First Middle Last"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Username</label>
                <input
                    type="text"
                    placeholder="Only _ and aplhabetes "
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
            </div>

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

            <button onClick={handleRegister} disabled={loading}>
                {loading ? "Creating account..." : "Register"}
            </button>

            <p className="login-footer">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}