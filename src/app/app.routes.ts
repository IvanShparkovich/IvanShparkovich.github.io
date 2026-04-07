import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { FemaleComponent } from './female/female.component';
import { MaleComponent } from './male/male.component';

export const routes: Routes = [
    {
        path: 'auth',
        component: AuthComponent,
    },
    {
        path: 'male',
        component: MaleComponent,
    },
    {
        path: 'female',
        component: FemaleComponent,
    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'auth',
    },
];
