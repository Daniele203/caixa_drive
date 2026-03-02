import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  usuario = '';
  senha = '';

  private router = inject(Router);
  private apiService = inject(ApiService);

  entrar() {
    const usuarioDigitado = this.usuario.trim();
    const senhaDigitada = this.senha.trim();

    if (!usuarioDigitado || !senhaDigitada) {
      alert('Preencha todos os campos');
      return;
    }

    this.apiService.getUsuarios().subscribe({
      next: (listaUsuarios) => {
        const usuarioEncontrado = listaUsuarios.find(
          (u) =>
            u.usuario.trim() === usuarioDigitado &&
            u.senha.trim() === senhaDigitada,
        );

        if (usuarioEncontrado) {
          localStorage.setItem('logado', 'true');

          localStorage.setItem('usuarioLogado', usuarioEncontrado.usuario);

          this.router.navigateByUrl('/dashboard/perfil');
        } else {
          alert('Usuário e senha inválidos');
        }
      },
      error: (error) => {
        console.error('Erro ao carregar a lista de usuários', error);
        alert('Erro ao conectar com o banco de dados');
      },
    });
  }
}
