import { Company } from "./company";

export class Project {
    id_project?: string;
    name!: string;
    description!: string;
    deadline!: string;
    company_id?: string;
    company?: Partial<Company>;
}