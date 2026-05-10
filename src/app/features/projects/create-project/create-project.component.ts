import { Component, EventEmitter, Input, Output, inject } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MaterialModule } from '../../../shared/material.module';
import { CommonModule } from '@angular/common';
import { Project, User } from '../../../shared/interfaces/tracking.interface';
import { ProjectService } from '../../../shared/services/project.service.service';
import { IniselectfieldComponent } from '../../../shared/input_fields/date-fields/inidatefield/iniselectfield/iniselectfield.component';


@Component({
  selector: 'app-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    IniselectfieldComponent,
  ]
})
export class CreateProjectComponent {
  project: Project = {} as Project;
  @Input({required: true}) users: User[] = [];
  @Output() projectSubmitted: EventEmitter<Project> = new EventEmitter();
  userOptions: { value: unknown; display: string }[] = [];
  projectForm: FormGroup;
  constructor(formBuilder : FormBuilder, private projectService: ProjectService) { 
      this.projectForm = formBuilder.group({
          name: ["", Validators.required],
          company: ["", Validators.required],
          description: ["", Validators.required],
          worked_on: [[], Validators.required],
          project_hours: [0, Validators.required],
      });
  }
  ngOnInit(): void {
      this.userOptions = this.users.map((user) => ({
          value: user.id,
          display: user.name,
        }));
  }

  onSubmit(): void {
      this.project.name = this.projectForm.value.name;
      this.project.company = this.projectForm.value.company;
      this.project.description = this.projectForm.value.description;
      this.project.worked_on = this.projectForm.value.worked_on;
      this.project.project_hours = this.projectForm.value.project_hours;

      this.projectService.createProject(this.project).subscribe((project) => {
          this.project = project;
      });
      this.projectSubmitted.emit(this.project);
      
  }
}
