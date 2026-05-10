import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { MaterialModule } from '../../../shared/material.module';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Project, User } from '../../../shared/interfaces/tracking.interface';
import { InidatefieldComponent } from "../../../shared/input_fields/date-fields/inidatefield/inidatefield/inidatefield.component";
import { IniselectfieldComponent } from "../../../shared/input_fields/date-fields/inidatefield/iniselectfield/iniselectfield.component";
import { ProjectService } from '../../../shared/services/project.service.service';

@Component({
    selector: 'app-edit-project',
    standalone: true,
    templateUrl: './edit-project.component.html',
    styleUrl: './edit-project.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        MaterialModule,
        IniselectfieldComponent,
        ReactiveFormsModule,
        FormsModule,
    ]
})
export class EditProjectComponent implements OnInit{
    @Input({required: true}) project: Project = {} as Project;
    @Input({required: true}) users: User[] = [];
    userOptions: { value: unknown; display: string }[] = [];
    projectForm: FormGroup;
    constructor(formBuilder : FormBuilder, private projectService: ProjectService) { 
        this.projectForm = formBuilder.group({
            name: [this.project.name],
            company: [this.project.company],
            description: [this.project.description],
            worked_on: [this.project.worked_on],
            project_hours: [this.project.project_hours],
        });
    }
    ngOnInit(): void {
        this.userOptions = this.users.map((user) => ({
            value: user.id,
            display: user.name,
          }));
        this.projectForm.patchValue({
            name: this.project.name,
            company: this.project.company,
            description: this.project.description,
            worked_on: this.project.worked_on,
            project_hours: this.project.project_hours,
        });
    }

    onSubmit(): void {
        this.project.name = this.projectForm.value.name;
        this.project.company = this.projectForm.value.company;
        this.project.description = this.projectForm.value.description;
        this.project.worked_on = this.projectForm.value.worked_on;
        this.project.project_hours = this.projectForm.value.project_hours;

        this.projectService.updateProject(this.project).subscribe((project) => {
            this.project = project;
        });

        
    }

 }
