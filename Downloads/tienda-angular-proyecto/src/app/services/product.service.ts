import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';
import { ApiConfigService } from './api-config.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private http: HttpClient,
    private apiConfig: ApiConfigService
  ) { }

  getProducts(): Observable<Product[]> {
    // --- Conexión real al backend (cuando esté disponible) ---
    // return this.http.get<Product[]>(this.apiConfig.productsEndpoint);

    // --- Datos de prueba mientras no existe el backend ---
    const mockProducts: Product[] = [
      {
        id: 1, name: 'Teclado Mecánico RGB', price: 45.99,
        description: 'Switches azules, retroiluminado, cable trenzado.',
        category: 'Periféricos', rating: 5, stock: 12, icon: '⌨️'
      },
      {
        id: 2, name: 'Mouse Inalámbrico', price: 19.99,
        description: 'Ergonómico, 6 botones programables, batería 6 meses.',
        category: 'Periféricos', rating: 4, stock: 30, icon: '🖱️'
      },
      {
        id: 3, name: 'Monitor 24" Full HD', price: 129.99,
        description: 'Panel IPS, 75Hz, bordes ultra delgados.',
        category: 'Pantallas', rating: 5, stock: 7, icon: '🖥️'
      }
    ];
    return of(mockProducts);
  }
}