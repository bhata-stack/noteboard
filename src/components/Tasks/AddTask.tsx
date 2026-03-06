interface AddTaskProps {
  onClick: () => void;
}

function AddTask({ onClick }: AddTaskProps) {
  return (
    <div className="col-3">
      <div className="text-center align-items-center">
        <div className="card">
            <div className="btn btn-outline-primary" onClick={onClick}>
                <i className="bi bi-plus-square me-2"></i>
                Add New Task
            </div>
        </div>
      </div>
    </div>
  );
}

export default AddTask;
