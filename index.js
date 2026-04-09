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

//Ejercicio 2 - Callbacks

//1) Definir una función que se llame Calculadora, que reciba un array de números, y
//una callback.
function Calculadora(numerosCall, callback){
    callback(numerosCall);
    sumaArrow(numerosCall);
    restaArrow(numerosCall);
    multiplicacionArrow(numerosCall);
}
//A) Pasarle por argumento una función arrow que realice la suma de los elemtos
//del array
const sumaArrow =(numerosSumaArrow)=>{
    let totalSuma = 0;
    numerosSumaArrow.forEach(element => {
        totalSuma += element;
    });
    console.log(`El total de la suma es: ${totalSuma}`);
}
//B) Pasarle por argumento una función arrow que realice la resta de los elementos
//del array.
const restaArrow =(numerosRestaArrow)=>{
    let totalResta = numerosRestaArrow[0]*2;
    numerosRestaArrow.forEach(element => {
        totalResta -= element;
    });
    console.log(`El total de la resta es: ${totalResta}`);
}
//C) Pasarle por argumento una función arrow que realice la multiplicación de los
//elementos.
const multiplicacionArrow =(numerosMultiplicacionArrow)=>{
    numerosMultiplicacionArrow.forEach((element, i) => {
        numerosMultiplicacionArrow[i] = element * 2;
    });
    console.log(`Los numeros multiplicado por dos ${numerosMultiplicacionArrow}`);

}
const callback = function (num){
    console.log(`Los numeros originales son ${num}`);
}

let numerosCalcular=[ 2, 5, 7, 9];
Calculadora(numerosCalcular, callback);

// 2)Definir una función llamada agregarSiEstaEntreCeroYDiez, que reciba un número,
// y un array, la función debe validar si el número es mayor o igual a cero y menor o
// igual a 10, en caso favorable, debe agregarlo en la primera posición del array, caso
// contrario debe arrojar un error informando que el número es mayor o menor a lo
// establecido. Debe retornar el array con el resultado.
const agregarSiEstaEntreCeroYDieZ = (numerito, arrayNum) =>{
    if (numerito>=0 && numerito<=10){
        arrayNum.push(numerito);
    }
    else{
        console.log(`El numero ${numerito} es mayor o menor a lo establecido`)
    }
    return arrayNum;
}
let numeroElegido= -4;
let arrayN=[3,5,9,1];
console.log(agregarSiEstaEntreCeroYDieZ(numeroElegido,arrayN));

//3) Definir una función similar a la del punto 2, pero que en vez de un número reciba
//   un array con números y valide si cada uno de los elementos cumple con la
//   condición de estar entre cero y diez, debe retornar un array con los números que
//   cumplan la función.
const validarSiEstaEntreCeroYDieZ = (arrayNumerito) =>{
    let arrayvalidado = [];
    arrayNumerito.forEach(element=>{
        if (element>=0 && element<=10){
        arrayvalidado.push(element);
    }
    })
    return arrayvalidado;
}
let arrayNumeritos=[30,1,5,19,11]
console.log(validarSiEstaEntreCeroYDieZ(arrayNumeritos));

//4)  Momento de creatividad! – Definir una función que reciba tres parámetros, algo, y
//dos callbacks, que internamente las ejecute y realice algún procedimiento.
const nombresFiltrar=(nombre1,nombre2,nombre3, nombresCortos, nombresLargos)=>{
    console.log(`Los nombres cortos de tres letras son: ${nombresCortos(nombre1,nombre2,nombre3)}`);
    console.log(`Los nombres largos mayor a tres letras son: ${nombresLargos(nombre1,nombre2,nombre3)}`);
}
const nombresCortos=(nombre1,nombre2,nombre3)=>{
    let arrayCorto=[]
    let a = nombre1.length == 3 ? arrayCorto.push(nombre1) : "";
    let b = nombre2.length == 3 ? arrayCorto.push(nombre2) : "";
    let c = nombre3.length == 3 ? arrayCorto.push(nombre3) : "";
    return arrayCorto;
}
const nombresLargos=(nombre1,nombre2,nombre3)=>{
    let arrayLargo=[]
    let d = nombre1.length > 3 ? arrayLargo.push(nombre1) : "";
    let e = nombre2.length > 3 ? arrayLargo.push(nombre2) : "";
    let f = nombre3.length > 3 ? arrayLargo.push(nombre3) : "";
    return arrayLargo;
}
let nombre01 ="Ana";
let nombre02 ="Pepe";
let nombre03 ="Luz"; 
nombresFiltrar(nombre01,nombre02,nombre03,nombresCortos,nombresLargos);

//5) Realizar una función que se llame validarIngreso, que reciba una edad, y una
//   callback. Esta función debe validar por medio de un operador ternario si puede
//   intregar o no (la condición es que sea mayor a 18 años). El resultado del operador
//   ternario de debe pasar como argumento a la ejecución de la callback. (Podes
//   elegir que hacer con la función callback que le vas a pasar por agumento a la
//   función validarIngreso)
const validarIngreso=(edad,funcionCallback)=>{
    let permiso = edad>=18 ? "puede ingresar": "NO PUEDE INGRESAR"; 
    funcionCallback(permiso);
}
const funcionCallback=(validar)=>{
    console.log(`Esta persona ${validar}`);
}
let edad= 15;
validarIngreso(edad,funcionCallback);