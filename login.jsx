
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    function handleLogin(e) {
        e.preventDefault();

        const validStudent =
            role === 'student' &&
            email === 'student@xyz.com' &&
            password === 'student123';

        const validAdmin =
            role === 'admin' &&
            email === 'admin@xyz.com' &&
            password === 'admin123';

        if (validStudent || validAdmin) {

            localStorage.setItem('userRole', role);
            localStorage.setItem('userEmail', email);

            navigate('/dashboard');

        } else {
            setError('Invalid email or password!');
        }
    }

    return (
        <div className="login-container">

            <div className="login-card">

                <p className="login-subtitle">
                    XYZ LEARNING PLATFORM
                </p>

                <h2>Welcome Back</h2>

                <p className="login-description">
                    Login to continue your learning journey.
                </p>

                <div className="role-selection">

                    <button
                        type="button"
                        className={role === 'student' ? 'active-role' : ''}
                        onClick={() => {
                            setRole('student');
                            setError('');
                        }}
                    >
                        Student
                    </button>

                    <button
                        type="button"
                        className={role === 'admin' ? 'active-role' : ''}
                        onClick={() => {
                            setRole('admin');
                            setError('');
                        }}
                    >
                        Admin
                    </button>

                </div>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button type="submit" className="login-submit">
                        LOGIN →
                    </button>

                </form>

                <p className="login-footer">
                    Secure Learning Management System
                </p>

            </div>

        </div>
    );
}

export default Login;
