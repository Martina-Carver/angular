// projects-filter.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';
import { Project } from '../models/project';

@Pipe({
    name: 'projectsFilter'
})
export class ProjectsFilterPipe implements PipeTransform {
    transform(projects: Project[], filters: any, page: number = 0, pageSize: number = 10): Project[] {
        if (!projects) return [];

        const filteredProjects = this.applyFilters(projects, filters);

        return this.applyPagination(filteredProjects, page, pageSize);
    }
    private applyFilters(projects: Project[], filters: any): Project[] {

        if (!filters || Object.values(filters).every(val => !val)) return projects;

        return projects.filter(project => {
            const matchesName = filters.name
                ? project.name.toLowerCase().includes(filters.name.toLowerCase())
                : true;

            const matchesDescription = filters.description
                ? project.description.toLowerCase().includes(filters.description.toLowerCase())
                : true;

            const matchesDeadlineInitial = filters.deadlineInitial
                ? new Date(project.deadline) >= new Date(filters.deadlineInitial)
                : true;

            const matchesDeadlineFinal = filters.deadlineFinal
                ? new Date(project.deadline) <= new Date(filters.deadlineFinal)
                : true;
            const matchesCompany = filters.company_id !== undefined && filters.company_id !== null && filters.company_id !== ''
                ? project.company?.id?.toLowerCase().includes(filters.company_id.toLowerCase())
                : true;

            return matchesName && matchesDescription && matchesDeadlineInitial && matchesDeadlineFinal && matchesCompany;
        });
    }

    private applyPagination(projects: Project[], page: number, pageSize: number): Project[] {
        if (!pageSize || pageSize <= 0) return projects;

        const startIndex = page * pageSize;
        return projects.slice(startIndex, startIndex + pageSize);
    }

}