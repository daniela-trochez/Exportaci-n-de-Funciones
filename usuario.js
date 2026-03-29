
class Usuario{
    constructor(nombre, email, rol= "cliente"){
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo(){
        return `hola soy ${this.nombre} y mi rol es: ${this.rol}`
    }

    desactivar(){
        this.activo = false
        return `${this.nombre}, ha sido desactivado`
    }

    resumen(){
        let estado = this.activo ? "Activo":"No activo";
        return`Nombre: ${this.nombre}, Email: ${this.email}, Rol: ${this.rol}, Estado: ${estado}`;

    }
}

// clase hija
class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia){
        super(nombre, email,  "cliente Vip") //padre
        this.membresia = membresia

    }
    //sobreescribir
    saludo(){
        return`${super.saludo()}, y mi membresia es: ${this.membresia}`
    }

    beneficio(){
        return`${this.membresia}: es un nivel que te permiti consumir gratis `
        
    }

}


//exportar


export {Usuario, UsuarioVIP}