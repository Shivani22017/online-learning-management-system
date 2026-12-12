
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <h1>XYZ COMPANY</h1>

            <div>
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/courses" className="nav-link">Courses</Link>
                <Link to="/login" className="login-link">Login</Link>
            </div>
        </nav>
    );
}

export default Navbar;
