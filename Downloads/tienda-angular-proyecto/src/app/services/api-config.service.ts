import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

// Este servicio centraliza la configuración de la API del backend.
// Cualquier otro servicio (ProductService, UserService, etc.) puede
// inyectar ApiConfigService para obtener las rutas del backend
// sin repetir URLs "quemadas" en el código.
@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {

  private readonly baseUrl = environment.apiUrl;

  constructor() { }

  // Devuelve la URL base configurada según el entorno (dev/prod)
  getBaseUrl(): string {
    return this.baseUrl;
  }

  // Ejemplo de endpoints que expondrá el backend en Node.js/Express
  get productsEndpoint(): string {
    return `${this.baseUrl}/products`;
  }

  get usersEndpoint(): string {
    return `${this.baseUrl}/users`;
  }
}
