import { Task, taskFromJSON } from "./Task";

function translateStatus(status: number) {
    switch (status) {
        case 401:
            return "Please login again.";
        case 403:
            return "You do not have permission to view the project(s).";
        default:
            return "There was an error retrieving the tasks. Please try again.";
    };
};

function checkStatus(response: Response) {
    if (response.ok) {
        return response;
    } else {
        const httpErrorInfo = {
            status: response.status,
            statusText: response.statusText,
            url: response.url,
        };

        console.log(`HTTP Error Info: ${JSON.stringify(httpErrorInfo)}`);
        throw new Error(translateStatus(httpErrorInfo.status));
    };
};

function parseJSON(response: Response) {
    return response.json();
};

function convertToTasks(data: Task[]): Task[] {
    const tasks = data.map((task) => taskFromJSON(task));
    console.log("data", data)
    console.log("tasks", tasks)
    return tasks;
};

const TaskAPI = {
    load(url: string) {
        return fetch(url)
        .then(checkStatus)
        .then(parseJSON)
        .then(convertToTasks)
        .catch((error: TypeError) => {
            console.log(`Client Error Info: ${error}`);
            throw new Error("There was an error while loading tasks. Please try again.")
        });
    },

    save(url: string, task: Task) {
        return fetch(`${url}/${task.id}`, {
            method: "PUT",
            body: JSON.stringify(task, null, 2),
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then(checkStatus)
        .then(parseJSON)
        .catch((error: TypeError) => {
            console.log(`Client Error Info: ${error}`);
            throw new Error("There was an error while saving the tasks. Please try again.")
        });
    },
};

export default TaskAPI;