// Ejercicio 1: Comparar dos números
let numero1 = Number(prompt("Ejercicio 1: Ingresa el primer número:"));
let numero2 = Number(prompt("Ingresa el segundo número:"));

if (numero1 > numero2) {
  console.log("Ejercicio 1: El primer número es mayor.");
} else if (numero2 > numero1) {
  console.log("Ejercicio 1: El segundo número es mayor.");
} else {
  console.log("Ejercicio 1: Ambos números son iguales.");
}

// Ejercicio 2: Verificar si un número está en un rango
const RANGO_MINIMO = 10;
const RANGO_MAXIMO = 50;

let numero = Number(prompt("Ejercicio 2: Ingresa un número:"));

if (numero >= RANGO_MINIMO && numero <= RANGO_MAXIMO) {
  console.log("Ejercicio 2: El número está dentro del rango.");
} else {
  console.log("Ejercicio 2: El número está fuera del rango.");
}

// Ejercicio 3: Operaciones booleanas
let condicion1 = prompt("Ejercicio 3: Ingresa true o false para la primera condición:") === "true";
let condicion2 = prompt("Ingresa true o false para la segunda condición:") === "true";

console.log("Ejercicio 3: AND ->", condicion1 && condicion2);
console.log("Ejercicio 3: OR ->", condicion1 || condicion2);
console.log("Ejercicio 3: NOT condicion1 ->", !condicion1);
console.log("Ejercicio 3: NOT condicion2 ->", !condicion2);

// Ejercicio 4: Comparar nombres
let miNombre = "Alicia";
let nombre = prompt("Ejercicio 4: ¿Cuál es tu nombre?");

if (nombre === miNombre) {
  console.log("Ejercicio 4: ¡Tenemos el mismo nombre!");
} else {
  console.log("Ejercicio 4: Hola " + nombre + ", mucho gusto.");
}

// Ejercicio 5: Mayor de tres números
let num1 = Number(prompt("Ejercicio 5: Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

let mayor = Math.max(num1, num2, num3);

console.log("Ejercicio 5: El número mayor es: " + mayor);

// Ejercicio 6: Verificar mayoría de edad
let edad = Number(prompt("Ejercicio 6: Ingresa tu edad:"));

if (edad >= 18) {
  console.log("Ejercicio 6: Eres mayor de edad.");
} else {
  console.log("Ejercicio 6: Eres menor de edad.");
}

// Ejercicio 7: Convertir kg a libras
let pesoKg = Number(prompt("Ejercicio 7: Ingresa tu peso en kilogramos:"));
let pesoLibras = pesoKg * 2.20462;

console.log("Ejercicio 7: Tu peso en libras es: " + pesoLibras.toFixed(2));

// Ejercicio 8: Tipo de triángulo
let lado1 = Number(prompt("Ejercicio 8: Ingresa el primer lado del triángulo:"));
let lado2 = Number(prompt("Ingresa el segundo lado:"));
let lado3 = Number(prompt("Ingresa el tercer lado:"));

if (lado1 === lado2 && lado2 === lado3) {
  console.log("Ejercicio 8: El triángulo es equilátero.");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
  console.log("Ejercicio 8: El triángulo es isósceles.");
} else {
  console.log("Ejercicio 8: El triángulo es escaleno.");
}

// Ejercicio 9: Área y perímetro de un círculo
const PI = 3.14159;
let radio = Number(prompt("Ejercicio 9: Ingresa el radio del círculo:"));

let area = PI * radio * radio;
let perimetro = 2 * PI * radio;

console.log("Ejercicio 9: Área del círculo: " + area.toFixed(2));
console.log("Ejercicio 9: Perímetro del círculo: " + perimetro.toFixed(2));

// Ejercicio 10: Día de la semana
let diaNumero = Number(prompt("Ejercicio 10: Ingresa un número del 1 al 7:"));
let diasSemana = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

if (diaNumero >= 1 && diaNumero <= 7) {
  console.log("Ejercicio 10: El día es: " + diasSemana[diaNumero]);
} else {
  console.log("Ejercicio 10: Número fuera de rango. Debe ser entre 1 y 7.");
}
