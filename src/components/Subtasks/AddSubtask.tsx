interface AddSubtaskProps {
    onClick: () => void;
};

function AddSubtask({onClick}: AddSubtaskProps) {
    return (
        <li className="list-group-item btn btn-outline-primary mt-1" onClick={() => onClick()}>
            <div className="text-center">
            <div className="row align-items-center">
                <div className="col px-1">
                    <i className="bi bi-plus-square me-2"></i>
                    Add Subtask
                </div>
            </div>
            </div>
        </li>
    )
};

export default AddSubtask;