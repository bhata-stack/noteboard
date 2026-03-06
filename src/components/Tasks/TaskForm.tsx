import { useState, type ChangeEvent } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";

import { Subtask, Task } from "../../features/Task";
import AddSubtask from "../Subtasks/AddSubtask";
import SubtaskForm from "../Subtasks/SubtaskForm";
import SubtaskCard from "../Subtasks/SubtaskCard";
import SubtaskEdit from "../Subtasks/SubtaskEdit";

type Status = "Initialized" | "In Progress" | "Blocked" | "Completed";
type Change = ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>;

interface TaskFormProps {
  onSave: (task: Task) => void;
  onCancel: () => void;
}

function TaskForm({ onSave, onCancel }: TaskFormProps) {
  const emptyTask = new Task({ title: "", description: "" });

  const [task, setTask] = useState(emptyTask);
  const [editSubtask, setEditSubtask] = useState<Subtask | undefined>(
    undefined,
  );
  const [addSubtask, setAddSubtask] = useState(false);

  // Adjust color for task status
  let statusColor: string = "light";
  switch (task.status) {
    case "Initialized":
      statusColor = "light";
      break;
    case "In Progress":
      statusColor = "primary";
      break;
    case "Blocked":
      statusColor = "danger";
      break;
    case "Completed":
      statusColor = "success";
      break;
  }

  const handleSubtaskEditClick = (newSubtask: Subtask) => {
    setEditSubtask(newSubtask);
    setAddSubtask(false);
  };

  const cancelSubtaskEdit = () => {
    setEditSubtask(undefined);
    setAddSubtask(false);
  };

  const handleSubtaskChange = (newSubtask: Subtask) => {
    setTask((t) => {
      let updatedTask: Task;
      if (!t.subtasks) {
        updatedTask = { ...t, subtasks: [newSubtask] };
      } else {
        const newSubtasks = t.subtasks.map((st) => {
          return st.id === newSubtask.id ? newSubtask : st;
        });
        updatedTask = {
          ...task,
          modifiedTime: new Date(Date.now()),
          subtasks: newSubtasks,
        };
      }
      return updatedTask;
    });
    setEditSubtask(undefined);
  };

  const handleNewSubtask = (newSubtask: Subtask) => {
    let updatedTask: Task;
    setTask((t) => {
      if (!t.subtasks) {
        updatedTask = {
          ...t,
          modifiedTime: new Date(Date.now()),
          subtasks: [newSubtask],
        };
      } else {
        updatedTask = {
          ...t,
          modifiedTime: new Date(Date.now()),
          subtasks: t.subtasks.concat(newSubtask),
        };
      }
      return updatedTask;
    });
    setEditSubtask(undefined);
    setAddSubtask(false);
  };

  const handleDeleteSubtask = (removeSubtask: Subtask) => {
    let updatedSubtasks: Subtask[] | undefined;
    setTask((t) => {
      if (t.subtasks) {
        updatedSubtasks = t.subtasks.filter((st) => {
          return st.id !== removeSubtask.id;
        });
      } else {
        throw Error("Tried to remove subtask from task without them.");
      }
      if (updatedSubtasks.length === 0) {
        return {
          ...t,
          modifiedTime: new Date(Date.now()),
          subtasks: undefined,
        };
      } else {
        return {
          ...t,
          modifiedTime: new Date(Date.now()),
          subtasks: updatedSubtasks,
        };
      }
    });
    setEditSubtask(undefined);
    setAddSubtask(false);
  };

  const handleAddClick = () => {
    setAddSubtask(true);
  };

  const handleCancelClick = () => {
    onCancel();
  };

  const handleStatusUpdate = (status: Status) => {
    setTask((t) => {
      const updatedTask: Task = {
        ...t,
        modifiedTime: new Date(Date.now()),
        status: status,
      };
      return updatedTask;
    });
    onSave(task);
  };

  const handleEditChange = (event: Change) => {
    const { name, value } = event.target;

    setTask((t) => {
      return { ...t, [name]: value };
    });
  };

  const handleSave = () => {
    onSave(task);
  };

  return (
    <div className="col-3">
      <div className="card h-100 bg-light">
        <div className="card-header">
          <div className="row align-items-center">
            <div className="col col-auto">
              <input
                className="form-control mb-1"
                type="text"
                name="title"
                placeholder="Title"
                value={task.title}
                onChange={handleEditChange}
              />
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="mb-2">
            <DropdownButton
              id={`${task.id}-status-dropdown`}
              title={task.status}
              size="sm"
              variant={statusColor}
            >
              <Dropdown.Item onClick={() => handleStatusUpdate("Initialized")}>
                Initialized
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleStatusUpdate("In Progress")}>
                In Progress
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleStatusUpdate("Blocked")}>
                Blocked
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleStatusUpdate("Completed")}>
                Completed
              </Dropdown.Item>
            </DropdownButton>
          </div>
          <div className="mb-2">
            <textarea
              className="form-control"
              name="description"
              placeholder="Enter a description"
              value={task.description}
              onChange={handleEditChange}
            />
          </div>
          {task.subtasks && (
            <ul className="list-group r-2">
              {task.subtasks.map((subtask) => (
                <li key={subtask.id} className="list-group-item">
                  {editSubtask && subtask.id === editSubtask.id ? (
                    <SubtaskEdit
                      subtask={subtask}
                      onSave={handleSubtaskChange}
                      onCancel={cancelSubtaskEdit}
                      onDelete={handleDeleteSubtask}
                    />
                  ) : (
                    <SubtaskCard
                      subtask={subtask}
                      onChange={handleSubtaskChange}
                      onEdit={handleSubtaskEditClick}
                    />
                  )}
                </li>
              ))}
            </ul>
          )}
          <ul className="list-group r-2">
            {addSubtask ? (
              <li key={task.id} className="list-group-item">
                <SubtaskForm
                  onSave={handleNewSubtask}
                  onCancel={cancelSubtaskEdit}
                />
              </li>
            ) : (
              <AddSubtask onClick={handleAddClick} />
            )}
          </ul>
        </div>
        <div className="card-bottom">
          <div className="row justify-content-center mt-0 pb-3">
            <div className="col-4">
              <button
                className="btn btn-sm btn-outline-success"
                onClick={handleSave}
              >
                <i className="bi bi-floppy pe-2"></i>
                Save
              </button>
            </div>
            <div className="col-4">
              <button
                className="btn btn-sm btn-outline-dark"
                onClick={handleCancelClick}
              >
                <i className="bi bi-x"></i>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskForm;
