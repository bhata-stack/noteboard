import { useState, type ChangeEvent } from "react";
import { Subtask } from "../../features/Task";

interface SubtaskCardProps {
    subtask: Subtask;
    onChange: (subtask: Subtask) => void;
    onEdit: (subtask: Subtask) => void
}

function SubtaskCard({ subtask: initialSubtask, onChange, onEdit }: SubtaskCardProps) {
    const [subtask, setSubtask] = useState<Subtask>(initialSubtask);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSubtask((st) => {
            return {...st, completed: event.target.checked};
        });
        onChange(subtask);
    };

    const handleEditClick = (subtask: Subtask) => {
        onEdit(subtask);
    };

    return (
        <div className="text-center">
        <div className="row align-items-center">
            <div className="col-1">
                <input
                className="form-check-input"
                type="checkbox"
                name="isCompleted"
                checked={subtask.completed}
                onChange={handleChange}
                id={subtask.id}
                />
            </div>
            <div className="col-8">
                <label className="form-check-label" htmlFor={subtask.id}>
                    {subtask.completed ? (
                        <s>{subtask.title}</s>
                    ) : (
                        <>{subtask.title}</>
                    )}
                </label>
            </div>
            <div className="col-2 px-1">
                <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => handleEditClick(subtask)}>
                    <i className="bi bi-pencil-square"></i>
                </button>
            </div>
        </div>
        {subtask.description && (
            <div className="row mt-2"><em>{subtask.description}</em></div>
        )}
        </div>
    );
};

export default SubtaskCard;