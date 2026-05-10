import { Routes } from '@angular/router';
import { AppShellComponent } from './_layout/app-shell/app-shell.component';
import { TrackingOverviewComponent } from './features/tracking-overview/tracking-overview.component';

export const routes: Routes = [
    { path: '', component: AppShellComponent, children: [
        {path: '', component: TrackingOverviewComponent},
        { path: 'create-project', loadComponent: () => import('./features/projects/create-project/create-project.component').then(module => module.CreateProjectComponent)},
        { path: 'projects', loadComponent: () => import('./features/projects/projects.component').then(module => module.ProjectsComponent)},
        { path: 'create-task', loadComponent: () => import('./features/tracking-overview/create-task/create-task.component').then(module => module.CreateTaskComponent)},
    ]},
    { path: '**', redirectTo: ''}
];
