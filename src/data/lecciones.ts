import type { Leccion, Nivel } from '../types/leccion';

export const NIVELES: Nivel[] = [
  { id: 'novato', etiqueta: 'Novato', habilitado: true },
  { id: 'principiante', etiqueta: 'Principiante', habilitado: false },
  { id: 'intermedio', etiqueta: 'Intermedio', habilitado: false },
  { id: 'avanzado', etiqueta: 'Avanzado', habilitado: false },
];

export const lecciones: Leccion[] = [
  {
    id: 'variables',
    nivel: 'novato',
    titulo: 'Variables',
    palabrasClave: ['variable', 'variables', 'guardar', 'valor', 'declarar'],
    voz: 'Una variable es un espacio en memoria con un nombre para guardar un valor. En C más más debes indicar el tipo de dato antes del nombre de la variable, por ejemplo un número entero o un texto.',
    codigo: `#include <iostream>

int main() {
    int edad = 20;
    std::cout << edad << std::endl;
    return 0;
}`,
  },
  {
    id: 'tipos-de-datos',
    nivel: 'novato',
    titulo: 'Tipos de datos',
    palabrasClave: ['tipo', 'tipos', 'dato', 'datos', 'int', 'double', 'char', 'bool', 'string'],
    voz: 'Los tipos de datos definen qué clase de información puede guardar una variable. Los más comunes son enteros para números sin decimales, decimales de doble precisión, caracteres individuales, booleanos para verdadero o falso, y cadenas de texto.',
    codigo: `#include <iostream>
#include <string>

int main() {
    int numero = 10;
    double precio = 19.99;
    char inicial = 'A';
    bool activo = true;
    std::string nombre = "Ana";

    std::cout << nombre << " tiene " << numero << std::endl;
    return 0;
}`,
  },
  {
    id: 'cout-cin',
    nivel: 'novato',
    titulo: 'Entrada y salida (cout y cin)',
    palabrasClave: ['cout', 'cin', 'imprimir', 'mostrar', 'leer', 'entrada', 'salida', 'pantalla'],
    voz: 'Para mostrar mensajes en pantalla se usa salida estándar con dos signos menor que. Para leer lo que escribe el usuario desde el teclado se usa entrada estándar con dos signos mayor que.',
    codigo: `#include <iostream>

int main() {
    int edad = 0;
    std::cout << "Escribe tu edad: ";
    std::cin >> edad;
    std::cout << "Tienes " << edad << " años." << std::endl;
    return 0;
}`,
  },
  {
    id: 'operadores',
    nivel: 'novato',
    titulo: 'Operadores',
    palabrasClave: ['operador', 'operadores', 'suma', 'resta', 'multiplicacion', 'division', 'modulo', 'comparar'],
    voz: 'Los operadores permiten hacer cálculos y comparaciones. Tienes operadores aritméticos como suma, resta, multiplicación, división y módulo, además de operadores de comparación como igual, diferente, mayor o menor.',
    codigo: `#include <iostream>

int main() {
    int a = 8;
    int b = 3;
    std::cout << "Suma: " << (a + b) << std::endl;
    std::cout << "Residuo: " << (a % b) << std::endl;
    std::cout << "Es mayor: " << (a > b) << std::endl;
    return 0;
}`,
  },
  {
    id: 'condicional-if',
    nivel: 'novato',
    titulo: 'Condicional if',
    palabrasClave: ['if', 'else', 'condicional', 'condicion', 'decision', 'si'],
    voz: 'La estructura condicional sirve para tomar decisiones. Si una condición es verdadera, se ejecuta un bloque de código. Opcionalmente puedes agregar un bloque alternativo para cuando la condición sea falsa.',
    codigo: `#include <iostream>

int main() {
    int calificacion = 85;
    if (calificacion >= 60) {
        std::cout << "Aprobado" << std::endl;
    } else {
        std::cout << "Reprobado" << std::endl;
    }
    return 0;
}`,
  },
  {
    id: 'ciclos',
    nivel: 'novato',
    titulo: 'Ciclos (for y while)',
    palabrasClave: ['ciclo', 'ciclos', 'bucle', 'bucles', 'for', 'while', 'repetir'],
    voz: 'Los ciclos permiten repetir un bloque de código varias veces. El ciclo for se usa cuando sabes cuántas veces quieres repetir algo, y el ciclo while cuando quieres repetir mientras se cumpla una condición.',
    codigo: `#include <iostream>

int main() {
    for (int i = 1; i <= 3; ++i) {
        std::cout << "Paso " << i << std::endl;
    }
    return 0;
}`,
  },
  {
    id: 'funciones',
    nivel: 'novato',
    titulo: 'Funciones',
    palabrasClave: ['funcion', 'funciones', 'parametro', 'parametros', 'return', 'retornar'],
    voz: 'Una función es un bloque de código reutilizable que realiza una tarea específica. Puede recibir datos de entrada llamados parámetros y devolver un resultado al terminar.',
    codigo: `#include <iostream>

int sumar(int x, int y) {
    return x + y;
}

int main() {
    int resultado = sumar(4, 6);
    std::cout << "Resultado: " << resultado << std::endl;
    return 0;
}`,
  },
];
