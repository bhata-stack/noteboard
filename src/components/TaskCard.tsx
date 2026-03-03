import { useState } from "react";
import { Subtask, type Task } from "../features/Task";
import SubtaskCard from "./Subtasks/SubtaskCard";
import SubtaskEdit from "./Subtasks/SubtaskEdit";
import AddSubtask from "./Subtasks/AddSubtask";
import SubtaskForm from "./Subtasks/SubtaskForm";

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task: initialTask }: TaskCardProps) {
  const [task, setTask] = useState(initialTask);
  const [editSubtask, setEditSubtask] = useState<Subtask | undefined>(
    undefined,
  );
  const [addSubtask, setAddSubtask] = useState(false);

  // Adjust card background for task status
  let background = "text-white bg-secondary";
  switch (task.status) {
    case "initialized":
      background = "text-dark bg-light";
      break;
    case "in progress":
      background = "text-dark bg-light border-info";
      break;
    case "blocked":
      background = "text-white bg-secondary";
      break;
    case "completed":
      background = "text-white bg-success";
      break;
  }

  const cancelSubtaskEdit = () => {
    setEditSubtask(undefined);
    setAddSubtask(false);
  };

  const handleSubtaskChange = (newSubtask: Subtask) => {
    let updatedTask: Task;
    if (!task.subtasks) {
      updatedTask = { ...task, subtasks: [newSubtask] };
    } else {
      const newSubtasks = task.subtasks.map((st) => {
        return st.id === newSubtask.id ? newSubtask : st;
      });
      updatedTask = {
        ...task,
        modifiedTime: new Date(Date.now()),
        subtasks: newSubtasks,
      };
    }
    setTask(updatedTask);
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

  const handleSubtaskEditClick = (newSubtask: Subtask) => {
    setEditSubtask(newSubtask);
    setAddSubtask(false);
  };

  const handleAddClick = () => {
    setAddSubtask(true);
  };

  return (
    <div className="col-3">
      <div className={`card h-100 ${background}`}>
        <div className="card-header">
          <h4 className="card-title">{task.title}</h4>
        </div>
        <div className="card-body">
          <p className="card-subtitle mb-2 text-muted">{task.status}</p>
          {task.description && <p className="card-text">{task.description}</p>}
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
              <li className="list-group-item">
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
        <div className="card-bottom px-3">
          <p className="text-sm">
            <em>
              Last modified:{" "}
              {task.modifiedTime.toLocaleTimeString(undefined, {
                timeStyle: "short",
              })}
            </em>
          </p>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
