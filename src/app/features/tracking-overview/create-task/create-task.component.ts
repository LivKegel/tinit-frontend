import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormsModule,
  FormGroup,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MaterialModule } from '../../../shared/material.module';

import { InidatefieldComponent } from '../../../shared/input_fields/date-fields/inidatefield/inidatefield/inidatefield.component';
import { TaskService } from '../../../shared/services/task.service';
import {
  Project,
  Task,
  User,
} from '../../../shared/interfaces/tracking.interface';
import { take } from 'rxjs';
import { IniselectfieldComponent } from '../../../shared/input_fields/date-fields/inidatefield/iniselectfield/iniselectfield.component';

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.component.html',
  styleUrls: ['./create-task.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MaterialModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    InidatefieldComponent,
    IniselectfieldComponent,
  ],

})
export class CreateTaskComponent implements OnInit {
  @Input() task: Task | null = null;
  @Input() users: User[] = [];
  @Input() projects: Project[] = [];
  @Output() taskSubmitted: EventEmitter<Task> = new EventEmitter();
  @Output() taskRemoved: EventEmitter<number> = new EventEmitter();

  addressForm: FormGroup;

  public projectOptions: { value: unknown; display: string }[] = [];
  public userOptions: { value: unknown; display: string }[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private taskService: TaskService
  ) {
    this.addressForm = formBuilder.group({
      project: ['', Validators.required],
      task: ['', Validators.required],
      worked_on: [[], Validators.required],
      hours: ["", Validators.required],
      date: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.task) {
      this.addressForm.patchValue({ ...this.task, date: this.getDefaultDate(), });
    }

    this.projectOptions = this.projects.map((project) => ({
      value: project.id,
      display: `${project.name} - [${project.worked_total_hours}|${project.project_hours}]`,
    }));
    this.userOptions = this.users.map((user) => ({
      value: user.id,
      display: user.name,
    }));

  }

  onSubmit(): void {
    if (this.addressForm.valid) {
      const task = this.createTaskObj();
      if (this.task) {
        if (this.task.newCreated) {
          this.updateTask(task);
        } else {
          this.createTask(task);
        }
      } else {
        this.createTask(task);
      }
      // reset the form css classes
      this.addressForm.markAsPristine();
    }
  }

  createTaskObj(): Task {
    const dateValue = this.addressForm.get('date')?.value;
    // format the date to YYYY-MM-DD
    const formattedDate = new Date(dateValue).toISOString().split('T')[0];

    return {
      ...this.addressForm.value,
      newCreated: true,
      project_text: this.task?.project_text,
      date: formattedDate
    };
  }

  updateTask(task: Task): void {
    task.id = this.task?.id;
    this.taskService.updateTask(task).pipe(take(1)).subscribe((updatedTask: Task) => {
    });
  }

  createTask(task: Task): void {
    this.taskService.createTask(task).pipe(take(1)).subscribe((createdTask: Task) => {
      if (this.task) {
        task.id = createdTask.id;
        this.projects.find(project => project.id === createdTask.project)!.worked_total_hours += parseFloat(createdTask.hours.toString()) ;
        task.project_text = createdTask.project_text;
        this.taskSubmitted.emit(task);
      }
    });
  }

  deleteTask(): void {
    if (this.task?.id) {
        this.taskService.deleteTask(this.task).pipe(take(1)).subscribe(() => {
          this.taskRemoved.emit(this.task?.id);
      });
    }
  }

  getDefaultDate(): Date {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const hour = now.getHours();

    const SATURDAY = 6;
    const SUNDAY = 0;

    if (dayOfWeek === SATURDAY || dayOfWeek === SUNDAY) {
      // set the date to friday
      now.setDate(now.getDate() - (dayOfWeek === SUNDAY ? 2 : 1));
    } else if (hour < 12) {
      // set the date to yesterday
      now.setDate(now.getDate() - 1);
    }

    return now;
  }
}
