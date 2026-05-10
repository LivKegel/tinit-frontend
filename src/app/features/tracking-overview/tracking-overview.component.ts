import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatProgressBarModule} from '@angular/material/progress-bar';

import { TaskService } from '../../shared/services/task.service';
import { CreateTaskComponent } from './create-task/create-task.component';
import { Project, Task, User } from '../../shared/interfaces/tracking.interface';
import { MaterialModule } from '../../shared/material.module';
import { UserService } from '../../shared/services/user.service';
import { ProjectService } from '../../shared/services/project.service.service';


@Component({
    selector: 'app-tracking-overview',
    templateUrl: './tracking-overview.component.html',
    styleUrls: ['./tracking-overview.component.scss'],
    standalone: true,
    imports: [
        CommonModule,
        MaterialModule,
        CreateTaskComponent,
        MatProgressBarModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,

})
export class TrackingOverviewComponent implements OnInit{
  tasks : Task[] = [
  ];
  users : User[] = [
  ];
  projects : Project[] = [
  ];
  step : number = 0;

  emptyTask: Task = {newCreated:false, id: 0, project: '', task: '', worked_on: [], hours: 0.5, date: new Date()}


  /** Based on the screen size, switch from standard to one column per row */
constructor(private taskService: TaskService, private userService : UserService, private projectService : ProjectService, private changeDetectorRef: ChangeDetectorRef){ 

  }

  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks: Task[]) => {
      this.tasks = tasks;
      this.changeDetectorRef.markForCheck();


    });
    this.userService.getUser().subscribe((users: User[]) => {
      this.users = users;
      this.changeDetectorRef.markForCheck();

    });
    this.projectService.getProjects().subscribe((projects: Project[]) => {
      this.projects = projects;
      this.changeDetectorRef.markForCheck();
    });
    
  }
  onTaskSubmitted(task: Task): void {
    this.tasks.push(task);
  }
  onTaskRemoved(taskId: number): void {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
  }

  setStep(index: number| undefined): void {
    if (index !== undefined)
      this.step = index;
  }
  
}


