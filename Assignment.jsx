
function Assignment({ assignments }) {

    return (
        <div className="dashboard-panel">

            <div className="panel-heading">
                <h3>Assignments</h3>
                <span>{assignments.length} Total</span>
            </div>

            <div className="table-wrapper">

                <table className="dashboard-table">

                    <thead>
                        <tr>
                            <th>Assignment</th>
                            <th>Due Date</th>
                            <th>Submitted</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {assignments.map(item => (

                            <tr key={item.id}>

                                <td>{item.name}</td>

                                <td>{item.dueDate}</td>

                                <td>{item.submittedDate || '-'}</td>

                                <td>
                                    <span className={`status-badge ${item.status.toLowerCase().replaceAll(' ', '-')}`}>
                                        {item.status}
                                    </span>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Assignment;
