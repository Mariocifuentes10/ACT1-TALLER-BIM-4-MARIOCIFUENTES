import { Categoria } from "./Categoria.js";

export interface Producto {
  idProducto: number;
  nombreProducto: string;
  precio: number;
  stock: number;
  categoria: Categoria;
}

