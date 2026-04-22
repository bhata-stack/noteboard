interface SubtaskArgs {
    title: string;
    description?: string;
};

export interface TaskArgs extends SubtaskArgs {
    subtasks?: SubtaskArgs[];
};

export class Subtask {
    id: number
    title: string;
    description: string = "";
    completed: boolean = false;
    createdTime: Date;
    modifiedTime: Date;

    constructor({title, description}: SubtaskArgs) {
        this.id = Math.floor(Math.random() * 100000)
        this.title = title;
        this.description = description || "";
        this.createdTime = new Date(Date.now());
        this.modifiedTime = new Date(Date.now());
    };
};

export class Task extends Subtask {
    status: "Initialized" | "In Progress" | "Blocked" | "Completed" = "Initialized";
    subtasks?: Subtask[];

    constructor({title, description, subtasks}: TaskArgs) {
        super({title, description});
        if (subtasks) {
            this.subtasks = [];
            for (const subtask of subtasks) {
                this.subtasks.push(new Subtask(subtask));
            };
        };
    };
};

export function subtaskFromJSON(data: Subtask): Subtask {
    const subtask = new Subtask({"title": ""});
    subtask.title = data.title;
    subtask.id = data.id;
    subtask.completed = data.completed;
    subtask.createdTime = new Date(data.createdTime);
    subtask.modifiedTime = new Date(data.modifiedTime);
    if (data.description) {
        subtask.description = data.description;
    }
    return subtask;
};

export function taskFromJSON(data: Task): Task {
    const task = new Task({"title": ""});
    task.title = data.title;
    task.id = data.id;
    task.completed = data.completed;
    task.status = data.status;
    task.createdTime = new Date(data.createdTime);
    task.modifiedTime = new Date(data.modifiedTime);
    if (data.description) {
        task.description = data.description;
    };
    if (data.subtasks) {
        task.subtasks = data.subtasks.map(
            (subtask) => subtaskFromJSON(subtask)
        );
    };
    return task;
}