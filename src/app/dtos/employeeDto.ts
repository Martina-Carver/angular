import { Project } from "../models/project";

export class CreateEmployeeDto {
    name!: string;
    lastname!: string;
    email!: string;
    dni!: string;
    password!: string;
    project!: Project;
}