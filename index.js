// Ejercicio 01 Funciones y array

//1)Crear una funcion que reciba dos parametros y retorne un valor
function resta(a,b){
    return a -b;
}
console.log(resta(5,10));
//2)Crea una funcion que se llame calcularAreaCuadrado que reciba un parametro que sea el
//  lado del cuadrado, calcule el area y la retorne.
function calcularAreaCuadrado(lado){
    return lado *lado;
}
console.log(calcularAreaCuadrado(4));
//3)Crear una funcion por declaracion puede ser la que quieras
function caraFeliz(){
    return ":D"
}
console.log(caraFeliz());
//4) Crear una funcion lambda por expresion que se llame autosuma, recibe un parametro
//  que es un array de numeros y retorna la suma del total de los numeros
// ( utilizar foreach para recorrer el array)
const autosuma = function (array){
    let total = 0;
    array.forEach(element => {
        total+= element;
    });
    return total;
}
let numeros = [2,5,19];
console.log(autosuma(numeros));
//5) Crear una funcion flecha (arrow function) que reciba un nombre, el año de nacimiento y
//  retorne un string que diga: "Hola -nombre- este año tenes o cumplis -numero- años" 
const flecha = (nombre,añoNacimiento) =>{
    let edad = 2026 - añoNacimiento;
    let saludo= `Hola ${nombre} este año tenes o cumplis ${edad} años`;
    return saludo;
}
console.log(flecha("Pepe",2001));
// 6) Crear una funcion lambda que se llame inscribirAlumno, que reciba un array de alumnos y
//  un nombre, que agregue al alumno en la ultima posicion del array.
const inscribirAlumno = function (alumnos, nombreNuevo){
    alumnos.push(nombreNuevo);
    return alumnos;
}
const alumnos =["Azul","Flor","Elena"];
let nombreNuevo = "Jazmin";
console.log(inscribirAlumno(alumnos,nombreNuevo));
//7) Crear una funcion que se llame buscador, que reciba un array con nombres de alumnos y
//  un nombre a buscar y diga si encuentra el nombre en la lista.
const buscador= (nombresAlumnos,nombreBuscar)=>{
    nombresAlumnos.filter(element => element = nombreBuscar)
    console.log(`El nombre ${nombreBuscar} esta en la lista`);
}
let nombresDeAlumnos = ["Boomer","Lola","Yaguer","Bizcocho","Juanito"]; //Son los nombres de mis perros
let nombreBuscado = "Bizcocho"
buscador(nombresDeAlumnos, nombreBuscado);