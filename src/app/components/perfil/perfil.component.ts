import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Estoque } from '../../models/estoque.interface';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {
  private api = inject(ApiService);

  usuarioNome = localStorage.getItem('usuarioLogado') ?? '';
  usuarioId = localStorage.getItem('usuarioId') ?? '';

  reservasIds: number[] = [];
  estoque: Estoque[] = [];
  carrosReservados: Estoque[] = [];

  carregando = true;
  erro = '';

  ngOnInit(): void {
    this.reservasIds = this.lerReservas();

    this.api.getEstoque().subscribe({
      next: (lista) => {
        this.estoque = lista;
        this.atualizarReservados();
        this.carregando = false;
      },
      error: (e) => {
        console.error(e);
        this.erro = 'Não foi possível carregar seus dados.';
        this.carregando = false;
      },
    });
  }

  private reservasKey(): string {
    return this.usuarioId ? `reservas_${this.usuarioId}` : 'reservas';
  }

  private lerReservas(): number[] {
    const raw = localStorage.getItem(this.reservasKey());
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private salvarReservas(ids: number[]): void {
    localStorage.setItem(this.reservasKey(), JSON.stringify(ids));
  }

  private atualizarReservados(): void {
    const set = new Set(this.reservasIds);
    this.carrosReservados = this.estoque.filter((c) => set.has(c.id));
  }

  cancelarReserva(idCarro: number): void {
    this.reservasIds = this.reservasIds.filter((id) => id !== idCarro);
    this.salvarReservas(this.reservasIds);
    this.atualizarReservados();
  }

  limparTudo(): void {
    this.reservasIds = [];
    this.salvarReservas([]);
    this.atualizarReservados();
  }

  fotoSrc(foto: string): string {
    return `images/${foto}`;
  }
}
