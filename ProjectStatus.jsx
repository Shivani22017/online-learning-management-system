
function ProjectStatus({ projects }) {

    return (
        <div className="dashboard-panel">

            <div className="panel-heading">
                <h3>Project Status</h3>
                <span>{projects.length} Projects</span>
            </div>

            <div className="project-list">

                {projects.map(project => (

                    <div className="project-item" key={project.id}>

                        <div>
                            <h4>{project.name}</h4>
                            <p>Due Date: {project.dueDate}</p>
                        </div>

                        <span className={`status-badge ${project.status.toLowerCase().replaceAll(' ', '-')}`}>
                            {project.status}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ProjectStatus;
