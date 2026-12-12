
function CourseProgress({ courses }) {

    return (
        <div className="dashboard-panel">

            <div className="panel-heading">
                <h3>Course Progress</h3>
                <span>My Learning</span>
            </div>

            <div className="progress-list">

                {courses.map(course => (

                    <div className="progress-item" key={course.id}>

                        <div className="progress-info">
                            <strong>{course.name}</strong>
                            <span>{course.progress}%</span>
                        </div>

                        <div className="dashboard-progress-bar">
                            <div
                                className="dashboard-progress-fill"
                                style={{
                                    width: `${course.progress}%`
                                }}
                            ></div>
                        </div>

                        <p>
                            {course.progress === 100
                                ? 'Completed'
                                : `${course.completedLessons} of ${course.totalLessons} lessons completed`}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default CourseProgress;
