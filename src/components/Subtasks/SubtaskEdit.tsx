import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Subtask } from "../../features/Task";

interface SubtaskEditProps {
    subtask: Subtask;
    onCancel: () => void;
    onSave: (subtask: Subtask) => void;
    onDelete: (subtask: Subtask) => void;
}

type Change = ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>;

function SubtaskEdit({subtask: initialSubtask, onCancel, onSave, onDelete}: SubtaskEditProps) {
    const [subtask, setSubtask] = useState<Subtask>(initialSubtask);

    const handleChange = (event: Change) => {
        const {name, value} = event.target;

        setSubtask((st) => {
            return {...st, [name]: value}
        });
    };

    const handleCancel = (event: SyntheticEvent) => {
        event.preventDefault();
        onCancel();
    };

    const handleSave = (event: SyntheticEvent) => {
        event.preventDefault();
        onSave(subtask);
    };

    const handleDelete = (event: SyntheticEvent) => {
        event.preventDefault();
        onDelete(subtask);
    };

    return (
      <form onSubmit={handleSave}>
        <div className="container align-items-center text-center justify-content-start">
          <div className="row">
            <input
              className="form-control mb-1"
              type="text"
              name="title"
              placeholder="Title"
              value={subtask.title}
              onChange={handleChange}
            />
          </div>
          <div className="row">
            <textarea
              className="form-control"
              name="description"
              placeholder="Enter a description"
              value={subtask.description}
              onChange={handleChange}
            />
          </div>
          <div className="row justify-content-center mt-1 g-1">
            <div className="col-4">
              <button className="btn btn-sm btn-outline-success">
                <i className="bi bi-floppy p-1"></i>
                Save
              </button>
            </div>
            <div className="col-4">
              <button className="btn btn-sm btn-outline-dark" onClick={handleCancel}>
                <i className="bi bi-x p-1"></i>
                Cancel
              </button>
            </div>
            <div className="col-4">
              <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
                <i className="bi bi-trash p-1"></i>
                Delete
              </button>
            </div>
          </div>
        </div>
      </form>
    );
}

export default SubtaskEdit;