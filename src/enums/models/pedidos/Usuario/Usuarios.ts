
import { Estado } from "../../enums/Estado.js";
import { Rol } from "../../enums/Rol.js";

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  edad: number;
  correo: string;
  contrasena: number;
  rol: Rol;
  estado: Estado;
}

