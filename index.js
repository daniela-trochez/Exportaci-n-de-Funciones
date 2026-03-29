// NO crea clases
//  NO define funciones
//  SOLO usa lo que se importa

import { Producto, ProductoDigital } from "./producto";
import { Usuario,UsuarioVIP } from "./usuario";


const user1 = new Usuario("Ana","anita@gmail.com")
const user2 = new Usuario("Luis", "luis@gmail.com", "admin");
const user3 = new UsuarioVIP("Carlos", "vip@gmail.com", "Gold");

const p1 = new Producto ("mobil",800,"electro")
const p2 = new ProductoDigital("ebook",3200,"premium")

console.log(user3);
console.log(p2)

user1.desactivar();

const precioDescuento  = p1.aplicarDescuento(20);
console.log(p1.precio)
console.log("precio con descueto", precioDescuento)

console.log(p1.tarjeta());

console.log(user1.resumen())
