import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Onboarding } from './pages/onboarding/onboarding';
import { Dashboard } from './pages/dashboard/dashboard';
import { History } from './pages/history/history';
import { Criteria } from './pages/criteria/criteria';
import { Admin } from './pages/admin/admin';

export const routes: Routes = [
  { path: '',          component: Landing },
  { path: 'onboarding', component: Onboarding },
  { path: 'dashboard', component: Dashboard },
  { path: 'history',   component: History },
  { path: 'criteria',  component: Criteria },
  { path: 'admin',     component: Admin },
  { path: '**',        redirectTo: '' },
];
