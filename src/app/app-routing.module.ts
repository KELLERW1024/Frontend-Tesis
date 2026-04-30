import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './authentication/login/login.component';
import { RegisterComponent } from './authentication/register/register.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password.component';
import { ChangePasswordComponent } from './authentication/change-password/change-password.component';
import { DashboardInfoComponent } from './features/dashboard/dashboard-info/dashboard-info.component';
import { LayoutComponent } from './common/layout/layout.component';
import { CodeComponent } from './authentication/code/code.component';
import { LandingPageComponent } from './landing/landing-page/landing-page.component';
import { ExchangeComponent } from './features/exchange/exchange.component';

const routes: Routes = [
  { path: '', redirectTo: 'landing-page', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'change-password', component: ChangePasswordComponent },
  { path: 'code', component: CodeComponent },
  { path: 'landing-page', component: LandingPageComponent },

  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard-info', component: DashboardInfoComponent },
      { path: 'exchange/:idplan', component: ExchangeComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
