//ejercicio 1:
// Calcular el precio total con iva 

let precio = 300;
let iva = 21;
let ivaCalculado = (precio * iva) / 100;
let precioTotal = precio + ivaCalculado;
console.log(`El precio total de la compra es: $${precioTotal}`);

//ejercicio 2:
//Calcular el área y el perímetro del cuadrado. 
let lado = 5
let area = lado * lado
let perimetro = lado * 4
console.log('El area del cuadrado es: '+ area)
console.log('El perimetro del cuadrado es: '+ perimetro)

//ejercicio 3:
// Saludo con nombre.
let nombreUsuario = prompt("Escribe tu nombre")
alert('Hola '+ nombreUsuario)

//ejercicio 4:
//Promedio de tres numeros ingresdos.
let num1 = parseInt(prompt("Introduce el primer numero entero"))
let num2 = parseInt(prompt("Introduce el segundo numero entero"))
let num3 = parseInt(prompt("Introduce el tercer numero entero"))
let promedio = (num1 + num2 + num3) / 3
console.log("El valor promedio de los 3 numeros es: " + promedio) 

//ejercicio 5:
//Calcular consumo de combustible por Km
let litrosConsumidos = parseFloat(prompt("Ingresa litros de nafta consumidos"))
let kilometrosRecorridos = parseFloat(prompt("Ingresa los kilometros recorridos"))
let consumoPorKilometro = litrosConsumidos / kilometrosRecorridos
console.log("El consumo de combustible por kilometros es: " + consumoPorKilometro + " l/km")

//ejercicio 6:
//Crear una clase Ficha.
class Ficha {
    constructor(nombre) {
        this.nombre = nombre
        this.sesiones = []
        this.numSesiones = 0
    }
    anotar(kilometros) {
        this.sesiones.push(kilometros)
        this.numSesiones = this.sesiones.length
        console.log(`Sesion de ${kilometros} km anotada para ${this.nombre}.`)
    }
    media() {
        if (this.numSesiones === 0) {
            return 0
        }
        const totalKilometros = this.sesiones.reduce((suma, km) => suma + km, 0)
        const mediaKilometros = totalKilometros / this.numSesiones
        console.log(`La media de kilometros recorridos para ${this.nombre} es: ${mediaKilometros}`)
        return mediaKilometros
    }
}
// Prueba de la clase Ficha
const ficha1 = new Ficha("Juan")
ficha1.anotar(5)
ficha1.anotar(10)
ficha1.anotar(15)
ficha1.media() // Debería mostrar la media de 10 km

//ejercicio 7:
//Clase factura y lista de clienetes
class Cliente {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }
}
class Factura {
    constructor(id, listaCte, total) {
        this.cliente = listaCtes[id];
        this.total = total;
        this.estado = "pendiente";
    }
    imprimir = function() {
        console.log(`Factura para ${this.cliente.nombre}`);
        console.log(`Total: ${this.total}`);
        console.log(`Estado: ${this.estado}`);
    }
    cobrar = function() {
        this.estado = "pagada";
        console.log(`Factura pagada para ${this.cliente.nombre}`);
    }

}
const listaCtes = [
    new Cliente("Maria Lopez", "marialope@gmail.com", "382456732"),
    new Cliente("Juan Perez", "juanpe@gmail.com", "388567890"),
    new Cliente("Ana Gomez", "anita@gmail.com", "387453621")
];
const factura1 = new Factura(0, listaCtes, 150.75);
factura1.imprimir();
factura1.cobrar();
factura1.imprimir(); // Imprime el estado actualizado de la factura

//ejercicio 8:
// Clase proveedor y articulo
class Proveedor {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }
}
class Articulo {
    constructor(nombre, precio, proveedor) {
        this.nombre = nombre;
        this.precio = precio;
        this.proveedor = proveedor;
    }
    telefono() {
        return {
            nombre: this.proveedor.nombre,
            telefono: this.proveedor.telefono
        };
    }
}
const proveedor1 = new Proveedor("Lenovo", "lenovo@lenovo_argentina", "0110004562")
const articulo1 = new Articulo("Laptop ThinkPad", 1490000, proveedor1);

console.log(`Artículo: ${articulo1.nombre}, Precio: $${articulo1.precio}`);
console.log(`Proveedor: ${articulo1.telefono().nombre}, Teléfono: ${articulo1.telefono().telefono}`);


