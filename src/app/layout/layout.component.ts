import { Component, inject } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  Router,
} from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent {
  usuarioLogado = localStorage.getItem('usuarioLogado') ?? '';

  private router = inject(Router);

  sair() {
    localStorage.removeItem('logado');
    localStorage.removeItem('usuarioLogado');
    localStorage.removeItem('usuarioId');

    this.router.navigateByUrl('/login');
  }
}
