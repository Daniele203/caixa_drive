import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { EstoqueComponent } from './components/estoque/estoque.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'estoque', pathMatch: 'full' },
      { path: 'estoque', component: EstoqueComponent },
      { path: 'perfil', component: PerfilComponent },
    ],
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
