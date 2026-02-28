interface SubtaskArgs {
    title: string;
    description?: string;
};

export interface TaskArgs extends SubtaskArgs {
    subtasks?: SubtaskArgs[];
};

export class Subtask {
    id: string
    title: string;
    description: string = "";
    status: string = "initialized"
    createdTime: Date;
    modifiedTime: Date;

    constructor({title, description}: SubtaskArgs) {
        this.id = Math.random().toString(36);
        this.title = title;
        this.description = description || "";
        this.createdTime = new Date(Date.now());
        this.modifiedTime = new Date(Date.now());
    };
};

export class Task extends Subtask {
    status: "initialized" | "in progress" | "blocked" | "completed" = "initialized";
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