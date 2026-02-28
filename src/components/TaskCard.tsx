import type { Task } from "../features/Task";

interface TaskCardProps {
    task: Task;
}

function TaskCard({task}: TaskCardProps) {
    // Adjust card background for task status
    let background = "text-white bg-secondary";
    switch (task.status) {
        case "initialized":
            background = "text-dark bg-light";
            break
        case "in progress":
            background = "text-dark bg-light border-info";
            break
        case "blocked":
            background = "text-white bg-secondary";
            break
        case "completed":
            background = "text-white bg-success";
            break
    };

    return (
        <div className="col">
            <div className={`card h-100 ${background}`}>
                <div className="card-header">
                    <h4 className="card-title">{task.title}</h4>
                </div>
                <div className="card-body">
                    <p className="card-subtitle mb-2 text-muted">{task.status}</p>
                    {task.description && <p className="card-text">{task.description}</p>}
                    {task.subtasks && (
                        <ul className="list-group">
                            {/* TODO: Replace this part with subtask component*/}
                            {task.subtasks.map((subtask) => (
                                <li key={subtask.id} className="list-group-item">
                                    <input type="checkbox"></input>
                                    <span>{subtask.title}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="card-bottom px-3">
                    <p>Last modified: {task.modifiedTime.toLocaleTimeString()}</p>
                </div>
            </div>
        </div>
    )
};

export default TaskCard;
