import { Routes } from '@angular/router';

import { UsersList } from './pages/users-list/users-list';
import { UserProfile } from './pages/user-profile/user-profile';
import { UserArticles } from './pages/user-articles/user-articles';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full'
    },
    {
        path: 'users',
        component: UsersList
    },
    {
        path: 'users/:userId',
        component: UserProfile
    },
    {
        path: 'users/:userId/articles',
        component: UserArticles
    }
];
