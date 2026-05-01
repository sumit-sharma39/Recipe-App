import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import './Navbar.css';
const Navbar = () => {
    const { user, logout } = useAuth();
    console.log("user" , user);

    return (
        <nav className="navbar">
        <NavLink to="/" className="navbar-brand">
            🍳 Recipify
        </NavLink>

        <div className="navbar-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Explore
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Saved
            </NavLink>
            {user && (
            <NavLink to="/add" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                + Add Recipe
            </NavLink>
            )}
        </div>

        <div className="navbar-actions">
            {user ? (
            <>
                <span className="navbar-username">👨‍🍳 {user.name}</span>
                <button className="btn-logout" onClick={logout}>Logout</button>
            </>
            ) : (
            <>
                <NavLink to="/login" className="btn-login">Login</NavLink>
                <NavLink to="/register" className="btn-register">Register</NavLink>
            </>
            )}
        </div>
        </nav>
    );
};

export default Navbar;