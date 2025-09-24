import { Routes } from '@angular/router';
import { Employee } from './Components/employee/employee';

export const routes: Routes = [

    {
        path:"",component:Employee
    },
    {
        path:"employee",component:Employee
    }
];
