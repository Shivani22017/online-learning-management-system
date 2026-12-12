
import { useLocation, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import CourseProgress from './components/CourseProgress';
import Assignment from './components/Assignment';
import ProjectStatus from './components/ProjectStatus';

import './Dashboard.css';

function Dashboard() {

    const location = useLocation();

    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');

    const section = location.state?.section || 'Overview';

    if (!role) {
        return <Navigate to="/login" replace />;
    }

    // DEMO STUDENT DATA

    const courses = [
        {
            id: 1,
            name: 'HTML',
            progress: 100,
            completedLessons: 10,
            totalLessons: 10
        },
        {
            id: 2,
            name: 'CSS',
            progress: 75,
            completedLessons: 9,
            totalLessons: 12
        },
        {
            id: 3,
            name: 'JavaScript',
            progress: 40,
            completedLessons: 4,
            totalLessons: 10
        },
        {
            id: 4,
            name: 'UI UX Design',
            progress: 0,
            completedLessons: 0,
            totalLessons: 8
        }
    ];

    const assignments = [
        {
            id: 1,
            name: 'HTML Portfolio',
            dueDate: '10 Dec 2026',
            submittedDate: '09 Dec 2026',
            status: 'On Time'
        },
        {
            id: 2,
            name: 'CSS Website',
            dueDate: '15 Dec 2026',
            submittedDate: '16 Dec 2026',
            status: 'Late'
        },
        {
            id: 3,
            name: 'JavaScript Calculator',
            dueDate: '20 Dec 2026',
            submittedDate: '',
            status: 'Pending'
        }
    ];

    const projects = [
        {
            id: 1,
            name: 'Personal Portfolio',
            dueDate: '12 Dec 2026',
            status: 'Completed'
        },
        {
            id: 2,
            name: 'Responsive Website',
            dueDate: '18 Dec 2026',
            status: 'In Progress'
        },
        {
            id: 3,
            name: 'JavaScript Application',
            dueDate: '25 Dec 2026',
            status: 'Pending'
        }
    ];

    // DEMO ADMIN DATA

    const students = [
        {
            id: 1,
            name: 'Shivani',
            email: 'student@xyz.com',
            courses: 4,
            completed: 1,
            progress: 54,
            assignments: '1/3',
            projects: '1/3',
            status: 'Active'
        },
        {
            id: 2,
            name: 'Arun',
            email: 'arun@xyz.com',
            courses: 3,
            completed: 2,
            progress: 82,
            assignments: '4/5',
            projects: '2/2',
            status: 'Active'
        },
        {
            id: 3,
            name: 'Priya',
            email: 'priya@xyz.com',
            courses: 2,
            completed: 1,
            progress: 65,
            assignments: '3/4',
            projects: '1/2',
            status: 'Active'
        }
    ];

    const completedCourses = courses.filter(
        course => course.progress === 100
    ).length;

    const averageProgress = Math.round(
        courses.reduce((sum, course) => sum + course.progress, 0) / courses.length
    );

    const completedAssignments = assignments.filter(
        item => item.status === 'On Time' || item.status === 'Late'
    ).length;

    const onTimeAssignments = assignments.filter(
        item => item.status === 'On Time'
    ).length;

    const completedProjects = projects.filter(
        item => item.status === 'Completed'
    ).length;

    const adminAverage = Math.round(
        students.reduce((sum, student) => sum + student.progress, 0) / students.length
    );

    function renderStudentContent() {

        if (section === 'My Courses') {
            return <CourseProgress courses={courses} />;
        }

        if (section === 'Assignments') {
            return <Assignment assignments={assignments} />;
        }

        if (section === 'Projects') {
            return <ProjectStatus projects={projects} />;
        }

        return (
            <>
                <div className="dashboard-stats">

                    <div className="stat-card">
                        <span>Enrolled Courses</span>
                        <h2>4</h2>
                        <p>Courses joined</p>
                    </div>

                    <div className="stat-card">
                        <span>Completed Courses</span>
                        <h2>{completedCourses}</h2>
                        <p>Successfully completed</p>
                    </div>

                    <div className="stat-card">
                        <span>Learning Progress</span>
                        <h2>{averageProgress}%</h2>
                        <p>Overall completion</p>
                    </div>

                    <div className="stat-card">
                        <span>Learning Days</span>
                        <h2>25</h2>
                        <p>Sample learning days</p>
                    </div>

                </div>

                <CourseProgress courses={courses} />

                <Assignment assignments={assignments} />

                <ProjectStatus projects={projects} />
            </>
        );
    }

    function renderAdminContent() {

if (section === 'Students') {
    return (
        <div className="dashboard-panel">
            <div className="panel-heading">
                <h3>All Students</h3>
                <span>{students.length} Registered</span>
            </div>

            <div className="table-wrapper">
                <table className="dashboard-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Courses</th>
                            <th>Progress</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map(student => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.courses}</td>
                                <td>{student.progress}%</td>
                                <td>{student.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}


        if (section === 'Courses') {
            return <CourseProgress courses={courses} />;
        }

        if (section === 'Assignments') {
            return <Assignment assignments={assignments} />;
        }

        if (section === 'Projects') {
            return <ProjectStatus projects={projects} />;
        }

        return (
            <>
                <div className="dashboard-stats">

                    <div className="stat-card">
                        <span>Total Students</span>
                        <h2>{students.length}</h2>
                        <p>Registered students</p>
                    </div>

                    <div className="stat-card">
                        <span>Active Students</span>
                        <h2>{students.filter(s => s.status === 'Active').length}</h2>
                        <p>Currently learning</p>
                    </div>

                    <div className="stat-card">
                        <span>Average Progress</span>
                        <h2>{adminAverage}%</h2>
                        <p>All students</p>
                    </div>

                    <div className="stat-card">
                        <span>Completed Assignments</span>
                        <h2>{completedAssignments}</h2>
                        <p>{onTimeAssignments} submitted on time</p>
                    </div>

                </div>

                <div className="dashboard-panel">

                    <div className="panel-heading">
                        <h3>Student Performance</h3>
                        <span>{students.length} Students</span>
                    </div>

                    <div className="table-wrapper">

                        <table className="dashboard-table">

                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Courses</th>
                                    <th>Completed</th>
                                    <th>Progress</th>
                                    <th>Assignments</th>
                                    <th>Projects</th>
                                </tr>
                            </thead>

                            <tbody>
                                {students.map(student => (

                                    <tr key={student.id}>
                                        <td>
                                            <strong>{student.name}</strong>
                                            <small className="student-email">
                                                {student.email}
                                            </small>
                                        </td>

                                        <td>{student.courses}</td>
                                        <td>{student.completed}</td>
                                        <td>{student.progress}%</td>
                                        <td>{student.assignments}</td>
                                        <td>{student.projects}</td>
                                    </tr>

                                ))}
                            </tbody>

                        </table>

                    </div>

                </div>

                <div className="admin-summary">
                    <div>
                        <span>Completed Projects</span>
                        <h2>{completedProjects}</h2>
                    </div>

                    <div>
                        <span>Total Assignments Submitted</span>
                        <h2>{completedAssignments}</h2>
                    </div>

                    <div>
                        <span>On-time Submissions</span>
                        <h2>{onTimeAssignments}</h2>
                    </div>
                </div>
            </>
        );
    }

    return (
        <div className="dashboard-layout">

            <Sidebar role={role} active={section} />

            <main className="dashboard-main">

                <div className="dashboard-topbar">
                    <div>
                        <p className="dashboard-welcome">
                            {role === 'admin' ? 'ADMIN PANEL' : 'STUDENT PORTAL'}
                        </p>

                        <h1>
                            {section === 'Overview'
                                ? 'Dashboard Overview'
                                : section}
                        </h1>
                    </div>

                    <div className="profile-info">
                        <div className="profile-avatar">
                            {role === 'admin' ? 'A' : 'S'}
                        </div>

                        <div>
                            <strong>
                                {role === 'admin' ? 'Administrator' : 'Student'}
                            </strong>
                            <p>{email}</p>
                        </div>
                    </div>
                </div>

                {role === 'admin'
                    ? renderAdminContent()
                    : renderStudentContent()}

            </main>

        </div>
    );
}

export default Dashboard;
