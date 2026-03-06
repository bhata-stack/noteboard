import type { TaskArgs } from "./Task";
import { Task } from "./Task";

export function initializeTasksFromArgs(taskArgs: TaskArgs[]): Task[] {
    const tasks: Task[] = [];
    for (const taskArg of taskArgs) {
        tasks.push(new Task(taskArg));
    };
    return tasks;
};