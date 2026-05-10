export interface Task {
    newCreated : boolean;
    id?: number;
    project: string;
    project_text?: string;
    task: string;
    hours: number;
    date: Date | string;
    worked_on: string[];
}


export interface Project {
    id: string;
    name: string;
    company: string;
    description: string;
    project_hours: number;
    worked_total_hours: number;
    worked_on: string[];

}

export interface User {
    id: number;
    name: string;
}
