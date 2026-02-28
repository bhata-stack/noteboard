import { useState } from "react"
import { initializeTasksFromArgs } from "../features/ImportTasks";

import MOCK_TASKS from "../data/tasks.json"
import TaskCard from "./TaskCard";


function TaskList() {
    const [tasks, setTasks] = useState(initializeTasksFromArgs(MOCK_TASKS));

    return (
        <div className="row row-cols-auto gy-3">
            {tasks.map((task) => (
                <TaskCard task={task} />
            ))}
        </div>
    )
};

export default TaskList;