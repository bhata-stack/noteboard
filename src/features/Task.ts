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