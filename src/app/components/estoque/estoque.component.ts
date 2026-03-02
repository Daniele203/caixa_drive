import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Estoque } from '../../models/estoque.interface';

@Component({
  selector: 'app-estoque',
  imports: [CommonModule],
  templateUrl: './estoque.component.html',
  styleUrl: './estoque.component.css',
})
export class EstoqueComponent implements OnInit {
  private api = inject(ApiService);

  carros: Estoque[] = [];
  carregando = true;
  erro = '';

  ngOnInit(): void {
    this.carregando = true;
    this.erro = '';

    this.api.getEstoque().subscribe({
      next: (dados) => {
        this.carros = dados;
        this.carregando = false;
      },
      error: (e) => {
        console.error('Erro ao carregar estoque:', e);
        this.erro = 'Não foi possível carregar o estoque.';
        this.carregando = false;
      },
    });
  }

  private reservasKey(): string {
    const usuarioId = localStorage.getItem('usuarioId');
    // se tiver usuarioId, separa por cliente; senão usa uma chave padrão
    return usuarioId ? `reservas_${usuarioId}` : 'reservas';
  }

  reservar(carro: Estoque): void {
    const key = this.reservasKey();

    const reservas: number[] = JSON.parse(localStorage.getItem(key) || '[]');

    if (reservas.includes(carro.id)) {
      alert('Você já reservou esse veículo');
      return;
    }

    reservas.push(carro.id);
    localStorage.setItem(key, JSON.stringify(reservas));

    alert('Veículo reservado com sucesso');
  }

  jaReservado(id: number): boolean {
    const key = this.reservasKey();
    const reservas: number[] = JSON.parse(localStorage.getItem(key) || '[]');
    return reservas.includes(id);
  }

  removerReserva(id: number): void {
    const key = this.reservasKey();
    const reservas: number[] = JSON.parse(localStorage.getItem(key) || '[]');

    const novasReservas = reservas.filter((x) => x !== id);
    localStorage.setItem(key, JSON.stringify(novasReservas));
  }
}
