import { useState } from "react"

import TaskCard from "./Tasks/TaskCard";
import AddTask from "./Tasks/AddTask";
import { Task } from "../features/Task";
import TaskForm from "./Tasks/TaskForm";

interface TaskListProps {
    initialTasks: Task[]
    propagateTasks: (tasks: Task[]) => void;
}

function TaskList({initialTasks, propagateTasks}: TaskListProps) {
    const [tasks, setTasks] = useState(initialTasks);
    const [addTask, setAddTask] = useState(false);

    const handleAddClick = () => {
        setAddTask(true);
    };

    const deleteTask = (removeTask: Task) => {
        let updatedTasks: Task[];
        setTasks((ts) => {
            updatedTasks = ts.filter((t) => {
                return t.id !== removeTask.id
            });
            return updatedTasks;
        });
        propagateTasks(tasks);
    };

    const saveTask = (task: Task) => {
        setTasks((ts) => {
            return ts.map((t) => {
                return t.id === task.id ? task : t;
            });
        });
        propagateTasks(tasks);
    };

    const saveNewTask = (task: Task) => {
        setTasks((ts) => {
            return ts.concat(task);
        });
        setAddTask(false);
        propagateTasks(tasks);
    };

    const cancelNewTask = () => {
        setAddTask(false);
    }

    return (
        <div className="row gy-3">
            {tasks.map((task) => (
                <TaskCard key={task.id} task={task} onSave={saveTask} onDelete={deleteTask}/>
            ))}
            {addTask ? (
                <TaskForm onSave={saveNewTask} onCancel={cancelNewTask}/>
            ) : (
                <AddTask onClick={handleAddClick}/>
            )}
        </div>
    )
};

export default TaskList;