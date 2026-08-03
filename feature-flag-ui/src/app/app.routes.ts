import { Routes } from '@angular/router';
import { FeatureFlagListComponent } from './components/feature-flag/feature-flag-list.component';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: 'feature-flags',
    pathMatch: 'full'
  },
  {
    path: 'feature-flags',
    component: FeatureFlagListComponent
  }
];


