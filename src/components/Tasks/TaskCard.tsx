import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

import { Subtask, Task } from "../../features/Task";
import SubtaskCard from "../Subtasks/SubtaskCard";
import SubtaskEdit from "../Subtasks/SubtaskEdit";
import AddSubtask from "../Subtasks/AddSubtask";
import SubtaskForm from "../Subtasks/SubtaskForm";

type Status =  "Initialized" | "In Progress" | "Blocked" | "Completed";
type Change = ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>;

interface TaskCardProps {
  task: Task;
  onSave: (task: Task) => void;
  onDelete: (task: Task) => void;
};

interface InfoIconProps {
    task: Task;
};

const InfoIcon = ({task}: InfoIconProps) => {
    const modifiedTime = task.modifiedTime.toLocaleTimeString(undefined, {timeStyle: "short"});
    const createdTime = task.createdTime.toLocaleTimeString(undefined, {timeStyle: "short"});

    return (
      <OverlayTrigger
        overlay={
        <Tooltip id={task.id.toString()}>
          Modified: {modifiedTime}
          <br />
          Created: {createdTime}
        </Tooltip>
      }>
        <i className="bi bi-info-circle"></i>
      </OverlayTrigger>
    );
};

function TaskCard({ task: initialTask, onSave, onDelete }: TaskCardProps) {
  const [task, setTask] = useState(initialTask);
  const [editingTask, setEditingTask] = useState(false);
  const [tempTask, setTempTask] = useState(initialTask);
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
        };
        return updatedTask;
    })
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

  const handleEditClick = () => {
    setTempTask(task);
    setEditingTask(true);
  };

  const handleCancelClick = () => {
    setTempTask(task);
    setEditingTask(false);
  }

  const handleStatusUpdate = (status: Status) => {
    setTask((t) => {
        const updatedTask: Task = {
            ...t,
            modifiedTime: new Date(Date.now()),
            status: status,
        };
        return updatedTask;
    })
    onSave(task);
  };

  const handleEditChange = (event: Change) => {
        const {name, value} = event.target;

        setTempTask((t) => {
            return {...t, [name]: value}
        });
  };

  const handleSave = (event: SyntheticEvent) => {
    event.preventDefault();
    setEditingTask(false);
    setTask((t) => {
        const updatedTask: Task = {
            ...t,
            "title": tempTask.title,
            "description": tempTask.description
        };
        return updatedTask;
    })
    onSave(task);
  };

  const handleDelete = (event: SyntheticEvent) => {
    event.preventDefault();
    setEditingTask(false);
    onDelete(task);
  };


  return (
    <div className="col-3">
      <div className="card h-100 bg-light">
        <div className="card-header">
          <div className="row align-items-center">
            {editingTask ? (
                <>
                    <div className="col col-auto">
                        <input
                        className="form-control mb-1"
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={tempTask.title}
                        onChange={handleEditChange}
                        />
                    </div>
                    <div className="col-2">
                        <button className="btn btn-sm btn-outline-dark" onClick={handleCancelClick}>
                            <i className="bi bi-x"></i>
                        </button>
                    </div>
                </>
            ) : (
                <>
                <div className="col">
                    <h4 className="card-title my-1">{task.title}</h4>
                </div>
                <div className="col-2 mx-1">
                    <div className="btn btn-sm btn-outline-primary" onClick={handleEditClick}>
                        <i className="bi bi-pencil-square"></i>
                    </div>
                </div>
                </>
            )}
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
          {editingTask ? (
            <div className="mb-2">
                <textarea
                className="form-control"
                name="description"
                placeholder="Enter a description"
                value={tempTask.description}
                onChange={handleEditChange}
                />
            </div>
          ) : (
            <>
            {/* TODO: Add expand/collapse for long descriptions */}
            {task.description && (
                <p className="card-text ps-2">{task.description}</p>
            )}
            </>
          )}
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
            {editingTask ? (
                <div className="card-bottom">
                <div className="row justify-content-center mt-0 pb-3">
                    <div className="col-4">
                    <button className="btn btn-sm btn-outline-success" onClick={handleSave}>
                        <i className="bi bi-floppy pe-2"></i>
                        Save
                    </button>
                    </div>
                    <div className="col-4">
                    <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
                        <i className="bi bi-trash pe-2"></i>
                        Delete
                    </button>
                    </div>
                </div>
                </div>
            ) : (
                <div className="card-bottom px-3">
                    <div className="text-md text-end pb-2">
                        <InfoIcon task={task} />
                    </div>
                </div>
            )}
      </div>
    </div>
  );
}

export default TaskCard;
