import { Project } from "./project";

export class Employee {

    id: string = "";
    name!: string;
    lastname!: string;
    email!: string;
    dni!: string;
    password!: string;
    project!: Project;
    isSelected?: boolean = false;
}