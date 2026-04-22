import { useEffect, useState } from "react";

import "./App.css"
import TaskList from "./components/TaskList";
import Settings from "./components/Settings";
import TaskAPI from "./features/TasksAPI";
import { Task } from "./features/Task";

// API for saving and loading files
const defaultURL = "http://localhost:4000/tasks";

function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [viewComplete, setViewComplete] = useState(true);

    useEffect(() => {
        async function loadTasks() {
            setLoading(true);
            try {
                const data = await TaskAPI.load(defaultURL);
                setTasks(data);
                setError("");
            } catch (e) {
                if (e instanceof Error) {
                    setError(e.message);
                };
            } finally {
                setLoading(false);
            };
        };
        loadTasks();
    }, []);

    const toggleViewComplete = () => {
        setViewComplete((view) => !view);
    }

    const saveTaskFile = () => {
        if (tasks) {
            console.log(tasks);
            for (const task of tasks) {
                TaskAPI.save(defaultURL, task);
            }
        };
    };

    const settings = {viewComplete: viewComplete}
    const changeSettings = {toggleViewComplete: toggleViewComplete, saveTasks: saveTaskFile}

    return (
    <div className="container-fluid mb-5 px-4">
        <div className="text-center m-4">
            <div className="row align-items-center justify-content-between">
                <div className="col"></div>
                <h1 className="col-9 display-3">Noteboard</h1>
                <div className="col">
                    <Settings settings={settings} changeSettings={changeSettings}/>
                </div>
            </div>
        </div>
        <hr></hr>
        {loading && (
            <div className="text-center pt-2">
                <div className="spinner-border" role="status">
                    <span className="sr-only"></span>
                </div>
                <div>Loading...</div>
            </div>
        )}
        {error && (
            <div className="text-center pt-2 h4">
                <i className="bi bi-exclamation-octagon-fill text-danger"></i>
                Error Loading Tasks
            </div>
        )}
        {!error && !loading && (
            <div>
                <TaskList initialTasks={tasks} propagateTasks={(tasks) => setTasks(tasks)}/>
            </div>
        )}
    </div>
  )
}

export default App;
