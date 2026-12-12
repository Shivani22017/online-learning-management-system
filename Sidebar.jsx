
import { Link, useNavigate } from 'react-router-dom';

function Sidebar({ role, active }) {

    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem('userRole');
        localStorage.removeItem('userEmail');
        navigate('/login');
    }

    const studentLinks = [
        { name: 'Overview', icon: '◈' },
        { name: 'My Courses', icon: '▣' },
        { name: 'Assignments', icon: '▤' },
        { name: 'Projects', icon: '▧' }
    ];

    const adminLinks = [
        { name: 'Overview', icon: '◈' },
        { name: 'Students', icon: '♙' },
        { name: 'Courses', icon: '▣' },
        { name: 'Assignments', icon: '▤' },
        { name: 'Projects', icon: '▧' }
    ];

    const links = role === 'admin'
        ? adminLinks
        : studentLinks;

    return (
        <aside className="dashboard-sidebar">

            <div className="sidebar-logo">
                <h2>XYZ</h2>
                <span>LEARNING</span>
            </div>

            <p className="sidebar-label">MAIN MENU</p>

            <nav className="sidebar-links">

                {links.map(link => (

                    <button
                        key={link.name}
                        className={
                            active === link.name
                                ? 'sidebar-link active'
                                : 'sidebar-link'
                        }
                        onClick={() => {
                            if (link.name === 'Overview') {
                                navigate('/dashboard');
                            } else {
                                navigate('/dashboard', {
                                    state: { section: link.name }
                                });
                            }
                        }}
                    >
                        <span>{link.icon}</span>
                        {link.name}
                    </button>

                ))}

            </nav>

            <div className="sidebar-bottom">

                <p>{role === 'admin' ? 'Administrator' : 'Student'}</p>

                <button onClick={logout}>
                    ↪ Logout
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
