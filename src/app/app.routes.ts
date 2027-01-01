import { Routes } from '@angular/router';

import { authGuard } from 'src/app/guards/auth.guard';
import { CodeReceiverComponent } from 'src/app/components/code-receiver/code-receiver.component';
import { DashboardComponent } from 'src/app/components/dashboard/dashboard.component';
import { LoginComponent } from 'src/app/components/login/login.component';
import { PageNotFoundComponent } from 'src/app/components/page-not-found/page-not-found.component';
import { ProfileComponent } from 'src/app/components/profile/profile.component';
import { StationTradingComponent } from 'src/app/components/station-trading/station-trading.component';

export const routes: Routes = [
  {
    canActivate: [authGuard],
    component: ProfileComponent,
    path: '',
  },
  {
    canActivate: [authGuard],
    component: DashboardComponent,
    path: 'dashboard',
  },
  {
    canActivate: [authGuard],
    component: StationTradingComponent,
    path: 'station-trading',
  },
  {
    component: LoginComponent,
    path: 'login',
  },
  {
    component: CodeReceiverComponent,
    path: 'code-receiver',
  },
  {
    component: PageNotFoundComponent,
    path: '**',
  },
];
