import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ApiService } from './services/api.service';
import { Estoque } from './models/estoque.interface';

export const estoqueResolver: ResolveFn<Estoque[]> = () => {
  const service = inject(ApiService);
  return service.getEstoque();
};
