class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

     calcularTotal() {
        return this.precio * 1.19; //con iva
    }

     aplicarDescuento(porcentaje){
        let descuento= this.precio*((porcentaje/100))
        let precio_final = this.precio- descuento
        return precio_final

     }
     resumen() {
        return `Producto: ${this.nombre}, Categoría: ${this.categoria}, Precio: ${this.precio}`;
    }

    tarjeta() {
        return `${this.nombre} | ${this.categoria} | precio con IVA: ${this.calcularTotal()}`;
    }

}
// pro1 = new Producto("tv",100,"Electro")
// pro1 = new Producto("Armario",100,"HOgar ")

class ProductoDigital extends Producto {

  constructor(nombre, precio, licencia) {
    super(nombre, precio, "Digital");
    this.licencia = licencia;
  }

  calcularTotal() {
    return this.precio; // sin IVA
  }
    tarjeta() {
    return `${this.nombre} - Licencia: ${this.licencia} | Precio: $${this.calcularTotal()}`;
  }


}
export { Producto, ProductoDigital };