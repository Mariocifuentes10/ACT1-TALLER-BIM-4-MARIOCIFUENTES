export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  category: string;
  rating: number;      // de 1 a 5
  stock: number;        // unidades disponibles
  icon: string;         // emoji representativo
}