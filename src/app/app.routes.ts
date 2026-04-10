import { Routes } from '@angular/router';
import { RicettaList } from './features/ricetta/ricetta-list/ricetta-list';
import { Error } from './layout/error/error';
import { RicettaDetail } from './features/ricetta/ricetta-detail/ricetta-detail';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/ricetta',
        pathMatch: 'full'
    },
    {
        path: 'ricetta',
        children: [
            {
                path: '',
                redirectTo: 'list',
                pathMatch: 'prefix'
            },
            {
                path: 'list',
                component: RicettaList
            },
            {
                path: 'detail/:id',
                component: RicettaDetail
            }
        ]
    },
    {
        path: 'error',
        component: Error
    },

];
