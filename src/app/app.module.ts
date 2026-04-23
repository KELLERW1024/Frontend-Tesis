import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './authentication/login/login.component';
import { RegisterComponent } from './authentication/register/register.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password.component';
import { ChangePasswordComponent } from './authentication/change-password/change-password.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './common/header/header.component';
import { SidebarComponent } from './common/sidebar/sidebar.component';
import { ListUsersComponent } from './features/users/list-users/list-users.component';
import { ListPlansComponent } from './features/plans/list-plans/list-plans.component';
import { DashboardInfoComponent } from './features/dashboard/dashboard-info/dashboard-info.component';
import { LayoutComponent } from './common/layout/layout.component';
import { CodeComponent } from './authentication/code/code.component';
import { NewPasswordComponent } from './authentication/new-password/new-password.component';
import { LandingPageComponent } from './landing/landing-page/landing-page.component';
import { ExchangeComponent } from './features/exchange/exchange.component';
import { ViewDocumentComponent } from './features/view-document/view-document.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ChangePasswordComponent,
    HeaderComponent,
    SidebarComponent,
    ListUsersComponent,
    ListPlansComponent,
    DashboardInfoComponent,
    LayoutComponent,
    CodeComponent,
    NewPasswordComponent,
    LandingPageComponent,
    ExchangeComponent,
    ViewDocumentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule, 
    HttpClientModule, FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
