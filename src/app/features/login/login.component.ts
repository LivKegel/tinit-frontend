import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { IniselectfieldComponent } from '../../shared/input_fields/date-fields/inidatefield/iniselectfield/iniselectfield.component';
import { UserService } from '../../shared/services/user.service';
import { User } from '../../shared/interfaces/tracking.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectedUserService } from '../../shared/services/selected-user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    IniselectfieldComponent,
    ReactiveFormsModule
  ],
  template: `
  <div class="login">
    <app-iniselectfield [options]="userOptions" [formControl]="logginFormControl" label="eingeloggt:"></app-iniselectfield>
  </div>
  `,
  styleUrl: './login.component.css',
  
})
export class LogginComponent implements OnInit{
  users: User[] = [];
  logginFormControl!: FormControl;
  public userOptions: { value: unknown; display: string }[] = [];

  constructor(
    private userService: UserService,
    private selectedUserService: SelectedUserService
  ) {

  }

  ngOnInit(): void {
    const selectedUser = this.selectedUserService.getSelectedUser();

    const userId = selectedUser?.id.toString();
    this.logginFormControl = new FormControl(userId);

    this.userService.getUser().subscribe((users: User[]) => {
      this.users = users;
      this.userOptions = this.users.map((user) => ({
        value: user.id,
        display: user.name,
      }));
    });

    this.logginFormControl.valueChanges.subscribe((selectedUserId) => {
      const selectedUser = this.users.find(user => user.id == selectedUserId);
      if (selectedUser) {
        this.selectedUserService.setSelectedUser(selectedUser);
        window.location.reload();
      }
    });
  }
}