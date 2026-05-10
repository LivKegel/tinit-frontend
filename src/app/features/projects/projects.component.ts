import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ProjectService } from '../../shared/services/project.service.service';
import { Project, User } from '../../shared/interfaces/tracking.interface';
import { MaterialModule } from '../../shared/material.module';
import { CreateProjectComponent } from "./create-project/create-project.component";
import { EditProjectComponent } from "./edit-project/edit-project.component";
import { UserService } from '../../shared/services/user.service';

@Component({
    selector: 'app-projects',
    standalone: true,
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        MaterialModule,
        CreateProjectComponent,
        EditProjectComponent
    ]
})
export class ProjectsComponent implements OnInit {


    projects: Project[] = [];
    users: User[] = [];

    constructor(projectService: ProjectService, userService: UserService) {
        projectService.getProjects().subscribe(projects => {
            this.projects = projects;
        });

        userService.getUser().subscribe(users => {
            this.users = users;
        });

    }

    ngOnInit(): void {
  
    }
    onProjectSubmitted(project: Project) {
        this.projects.push(project);
    } 

}
