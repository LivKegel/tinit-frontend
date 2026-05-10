import { Component, OnInit, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, CommonModule } from '@angular/common';

import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { MaterialModule } from '../../shared/material.module';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LogginComponent } from "../../features/login/login.component";
import { SelectedUserService } from '../../shared/services/selected-user.service';

@Component({
    selector: 'app-app-shell',
    templateUrl: './app-shell.component.html',
    styleUrls: ['./app-shell.component.scss'],
    standalone: true,
    imports: [
        MaterialModule,
        AsyncPipe,
        RouterOutlet,
        RouterLink, RouterLinkActive, CommonModule,
        LogginComponent
    ]
})
export class AppShellComponent implements OnInit{
  private breakpointObserver = inject(BreakpointObserver);
  selectedUser: any;

  constructor( private selectedUserService: SelectedUserService){
  }

  ngOnInit(): void {
    this.selectedUser = this.selectedUserService.getSelectedUser();

  }

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );
}
