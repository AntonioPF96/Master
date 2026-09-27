# Proyecto: Katas de Python
# Cada ejercicio empieza con su enunciado.
# Pasos seguidos:
# Primero van las funciones, debajo de cada enunciado.
# En los ejercicios que lo piden uso map, filter, reduce o lambda.
# Al final están los casos del árbol, el banco y los programas que piden datos.
# Para comprobarlos se han usado tanto datos válidos como datos incorrectos.

# Estos dos módulos ya vienen con Python.
import math
from functools import reduce

# ========================================================================
# EJERCICIO 1
# Escribe una función que reciba una cadena de texto como parámetro y devuelva un diccionario con las frecuencias de cada letra en la cadena. Los espacios no deben ser considerados.
# ========================================================================

def frecuencias_letras(texto):
    frecuencias = {}
    for letra in texto:
        # Solo cuento letras, así que los espacios y los signos se quedan fuera.
        if letra.isalpha():
            if letra in frecuencias:
                frecuencias[letra] = frecuencias[letra] + 1
            else:
                frecuencias[letra] = 1
    return frecuencias


# ========================================================================
# EJERCICIO 2
# Dada una lista de números, obtén una nueva lista con el doble de cada valor. Usa la función map().
# ========================================================================

def doble(numero):
    return numero * 2


def doblar_lista(numeros):
    # Con list dejo el resultado de map en una lista.
    resultado = list(map(doble, numeros))
    return resultado


# ========================================================================
# EJERCICIO 3
# Escribe una función que tome una lista de palabras y una palabra objetivo como parámetros. La función debe devolver una lista con todas las palabras de la lista original que contengan la palabra objetivo.
# ========================================================================

def palabras_con_objetivo(palabras, objetivo):
    resultado = []
    for palabra in palabras:
        if objetivo in palabra:
            resultado.append(palabra)
    return resultado


# ========================================================================
# EJERCICIO 4
# Genera una función que calcule la diferencia entre los valores de dos listas. Usa la función map().
# ========================================================================

def restar_dos_valores(numero1, numero2):
    return numero1 - numero2


def diferencia_listas(lista1, lista2):
    # Resto el primero con el primero, el segundo con el segundo, etc.
    resultado = list(map(restar_dos_valores, lista1, lista2))
    return resultado


# ========================================================================
# EJERCICIO 5
# Escribe una función que tome una lista de números como parámetro y un valor opcional nota_aprobado (por defecto 5). La función debe calcular la media de los números en la lista y determinar si la media es mayor o igual que nota_aprobado. Si es así, el estado será "aprobado"; de lo contrario, "suspenso". La función debe devolver una tupla que contenga la media y el estado.
# ========================================================================

def media_y_estado(numeros, nota_aprobado=5):
    if len(numeros) == 0:
        raise ValueError("No se puede calcular la media de una lista vacía.")

    suma = 0
    for numero in numeros:
        suma = suma + numero
    media = suma / len(numeros)

    if media >= nota_aprobado:
        estado = "aprobado"
    else:
        estado = "suspenso"

    return (media, estado)


# ========================================================================
# EJERCICIO 6
# Escribe una función que calcule el factorial de un número de manera recursiva.
# ========================================================================

def factorial(numero):
    if type(numero) != int or numero < 0:
        raise ValueError("El número debe ser un entero mayor o igual que cero.")

    # Paro al llegar a 0 o a 1, porque su factorial es 1.
    if numero == 0 or numero == 1:
        return 1
    else:
        # Vuelvo a llamar a factorial, esta vez con uno menos.
        return numero * factorial(numero - 1)


# ========================================================================
# EJERCICIO 7
# Genera una función que convierta una lista de tuplas a una lista de strings. Usa la función map().
# ========================================================================

def tupla_a_texto(tupla):
    return str(tupla)


def tuplas_a_strings(tuplas):
    resultado = list(map(tupla_a_texto, tuplas))
    return resultado


# ========================================================================
# EJERCICIO 8
# Escribe un programa que pida al usuario dos números e intente dividirlos. Si el usuario ingresa un valor no numérico o intenta dividir por cero, maneja esas excepciones de manera adecuada y muestra un mensaje indicando si la división fue exitosa o no.
# ========================================================================

def dividir_usuario():
    try:
        numero1 = float(input("Introduce el primer número: "))
        numero2 = float(input("Introduce el segundo número: "))
        resultado = numero1 / numero2
    except ValueError:
        print("División no realizada: debes introducir números.")
        return None
    except ZeroDivisionError:
        print("División no realizada: no se puede dividir entre cero.")
        return None
    else:
        print("División exitosa:", resultado)
        return resultado


# ========================================================================
# EJERCICIO 9
# Escribe una función que tome una lista de nombres de mascotas como parámetro y devuelva una nueva lista excluyendo ciertas mascotas prohibidas en España. La lista de mascotas a excluir es ["Mapache", "Tigre", "Serpiente Pitón", "Cocodrilo", "Oso"]. Usa la función filter().
# ========================================================================

def mascota_no_prohibida(mascota):
    # Uso las mascotas que aparecen en el enunciado.
    prohibidas = ["Mapache", "Tigre", "Serpiente Pitón", "Cocodrilo", "Oso"]
    if mascota in prohibidas:
        return False
    else:
        return True


def filtrar_mascotas(mascotas):
    resultado = list(filter(mascota_no_prohibida, mascotas))
    return resultado


# ========================================================================
# EJERCICIO 10
# Escribe una función que reciba una lista de números y calcule su promedio. Si la lista está vacía, lanza una excepción personalizada y maneja el error adecuadamente.
# ========================================================================

class ListaVaciaError(Exception):
    # Este es el error que uso cuando no hay números. No necesita nada más dentro.
    pass


def promedio_con_excepcion(numeros):
    if len(numeros) == 0:
        raise ListaVaciaError("No se puede calcular el promedio de una lista vacía.")

    suma = 0
    for numero in numeros:
        suma = suma + numero
    return suma / len(numeros)


# ========================================================================
# EJERCICIO 11
# Escribe un programa que pida al usuario que introduzca su edad. Si el usuario ingresa un valor no numérico o un valor fuera del rango esperado (por ejemplo, menor que 0 o mayor que 120), maneja las excepciones adecuadamente.
# ========================================================================

def pedir_edad():
    try:
        edad = int(input("Introduce tu edad en años enteros: "))
        if edad < 0 or edad > 120:
            raise ValueError("La edad debe estar entre 0 y 120.")
    except ValueError:
        print("Edad no válida. Escribe un número entero entre 0 y 120.")
        return None
    else:
        print("Edad válida:", edad)
        return edad


# ========================================================================
# EJERCICIO 12
# Genera una función que, al recibir una frase, devuelva una lista con la longitud de cada palabra. Usa la función map().
# ========================================================================

def longitud_palabra(palabra):
    return len(palabra)


def longitudes_palabras(frase):
    palabras = frase.split()
    resultado = list(map(longitud_palabra, palabras))
    return resultado


# ========================================================================
# EJERCICIO 13
# Genera una función que, para un conjunto de caracteres, devuelva una lista de tuplas con cada letra en mayúsculas y minúsculas. Las letras no pueden estar repetidas. Usa la función map().
# ========================================================================

def mayuscula_y_minuscula(letra):
    return (letra.upper(), letra.lower())


def pares_de_letras(caracteres):
    letras_sin_repetir = []
    for caracter in caracteres:
        # isalpha comprueba si es una letra. A y a cuentan como la misma.
        if caracter.isalpha():
            letra = caracter.lower()
            if letra not in letras_sin_repetir:
                letras_sin_repetir.append(letra)

    resultado = list(map(mayuscula_y_minuscula, letras_sin_repetir))
    return resultado


# ========================================================================
# EJERCICIO 14
# Crea una función que retorne las palabras de una lista que comiencen con una letra en específico. Usa la función filter().
# ========================================================================

def palabras_por_inicial(palabras, letra):
    if len(letra) != 1:
        raise ValueError("Debes indicar una sola letra.")

    # Dejo esta función dentro para poder usar la letra que me han pasado.
    def empieza_por_letra(palabra):
        if len(palabra) == 0:
            return False
        if palabra[0] == letra:
            return True
        else:
            return False

    resultado = list(filter(empieza_por_letra, palabras))
    return resultado


# ========================================================================
# EJERCICIO 15
# Crea una función lambda que sume 3 a cada número de una lista dada.
# ========================================================================

def sumar_tres(numero):
    return numero + 3


# A cada número de la lista le sumo 3.
sumar_tres_a_lista = lambda numeros: list(map(sumar_tres, numeros))


# ========================================================================
# EJERCICIO 16
# Escribe una función que tome una cadena de texto y un número entero n como parámetros y devuelva una lista de todas las palabras que sean más largas que n. Usa la función filter().
# ========================================================================

def palabras_mas_largas(texto, n):
    palabras = texto.split()

    def supera_longitud(palabra):
        return len(palabra) > n

    resultado = list(filter(supera_longitud, palabras))
    return resultado


# ========================================================================
# EJERCICIO 17
# Crea una función que tome una lista de dígitos y devuelva el número correspondiente. Por ejemplo, [5,7,2] corresponde al número 572. Usa la función reduce().
# ========================================================================

def agregar_digito(numero, digito):
    # Multiplicar por 10 deja sitio para el siguiente dígito.
    return numero * 10 + digito


def digitos_a_numero(digitos):
    for digito in digitos:
        if type(digito) != int or digito < 0 or digito > 9:
            raise ValueError("Cada dígito debe ser un entero del 0 al 9.")

    # Empezamos en 0: con [5, 7, 2] pasamos por 5, 57 y 572.
    resultado = reduce(agregar_digito, digitos, 0)
    return resultado


# ========================================================================
# EJERCICIO 18
# Escribe un programa en Python que cree una lista de diccionarios con información de estudiantes (nombre, edad, calificación) y use filter para extraer a los estudiantes con una calificación mayor o igual a 90.
# ========================================================================

def calificacion_alta(estudiante):
    return estudiante["calificacion"] >= 90


def estudiantes_destacados(estudiantes):
    resultado = list(filter(calificacion_alta, estudiantes))
    return resultado


# ========================================================================
# EJERCICIO 19
# Crea una función lambda que filtre los números impares de una lista dada.
# ========================================================================

def es_impar(numero):
    return numero % 2 != 0


# Me quedo con los números impares.
filtrar_impares = lambda numeros: list(filter(es_impar, numeros))


# ========================================================================
# EJERCICIO 20
# Para una lista con elementos de tipo integer y string, obtén una nueva lista solo con los valores int. Usa la función filter().
# ========================================================================

def es_entero(valor):
    # Miro el tipo exacto: aquí True y False no cuentan como enteros.
    return type(valor) == int


def solo_enteros(elementos):
    resultado = list(filter(es_entero, elementos))
    return resultado


# ========================================================================
# EJERCICIO 21
# Crea una función que calcule el cubo de un número dado mediante una función lambda.
# ========================================================================

def calcular_cubo(numero):
    cubo = lambda valor: valor * valor * valor
    return cubo(numero)


# ========================================================================
# EJERCICIO 22
# Dada una lista numérica, obtén el producto total de los valores. Usa la función reduce().
# ========================================================================

def multiplicar(numero1, numero2):
    return numero1 * numero2


def producto_lista(numeros):
    # Empiezo en 1. Si empezara en 0, al multiplicar siempre saldría 0.
    resultado = reduce(multiplicar, numeros, 1)
    return resultado


# ========================================================================
# EJERCICIO 23
# Concatena una lista de palabras. Usa la función reduce().
# ========================================================================

def unir_dos_palabras(texto, palabra):
    return texto + palabra


def concatenar_palabras(palabras):
    resultado = reduce(unir_dos_palabras, palabras, "")
    return resultado


# ========================================================================
# EJERCICIO 24
# Calcula la diferencia total en los valores de una lista. Usa la función reduce().
# ========================================================================

def restar_acumulado(acumulado, numero):
    return acumulado - numero


def diferencia_total(numeros):
    if len(numeros) == 0:
        raise ValueError("La lista debe tener al menos un número.")

    # Empiezo con el primer número de la lista, no con 0.
    # Por ejemplo, [20, 5, 3] se calcula como (20 - 5) - 3.
    resultado = reduce(restar_acumulado, numeros)
    return resultado


# ========================================================================
# EJERCICIO 25
# Crea una función que cuente el número de caracteres en una cadena de texto dada.
# ========================================================================

def contar_caracteres(texto):
    contador = 0
    for caracter in texto:
        contador = contador + 1
    return contador


# ========================================================================
# EJERCICIO 26
# Crea una función lambda que calcule el resto de la división entre dos números dados.
# ========================================================================

resto_division = lambda numero1, numero2: numero1 % numero2
# Si el segundo número es 0, Python lanza ZeroDivisionError.


# ========================================================================
# EJERCICIO 27
# Crea una función que calcule el promedio de una lista de números.
# ========================================================================

def promedio(numeros):
    if len(numeros) == 0:
        raise ValueError("No se puede calcular el promedio de una lista vacía.")

    suma = 0
    for numero in numeros:
        suma = suma + numero
    resultado = suma / len(numeros)
    return resultado


# ========================================================================
# EJERCICIO 28
# Crea una función que busque y devuelva el primer elemento duplicado en una lista dada.
# ========================================================================

def primer_duplicado(elementos):
    vistos = []
    for elemento in elementos:
        if elemento in vistos:
            return elemento
        else:
            vistos.append(elemento)
    return None


# ========================================================================
# EJERCICIO 29
# Crea una función que convierta una variable en una cadena de texto y enmascare todos los caracteres con el carácter '#' excepto los últimos cuatro.
# ========================================================================

def enmascarar(variable):
    texto = str(variable)
    resultado = ""
    for i in range(len(texto)):
        if i < len(texto) - 4:
            resultado = resultado + "#"
        else:
            resultado = resultado + texto[i]
    return resultado


# ========================================================================
# EJERCICIO 30
# Crea una función que determine si dos palabras son anagramas, es decir, si están formadas por las mismas letras pero en diferente orden.
# ========================================================================

def son_anagramas(palabra1, palabra2):
    palabra1 = palabra1.lower()
    palabra2 = palabra2.lower()

    if len(palabra1) != len(palabra2):
        return False
    # El enunciado pide un orden diferente: la misma palabra no cuenta.
    if palabra1 == palabra2:
        return False

    letras1 = {}
    letras2 = {}
    for letra in palabra1:
        if letra in letras1:
            letras1[letra] = letras1[letra] + 1
        else:
            letras1[letra] = 1
    for letra in palabra2:
        if letra in letras2:
            letras2[letra] = letras2[letra] + 1
        else:
            letras2[letra] = 1

    # Comparo los dos recuentos para ver si tienen las mismas letras.
    return letras1 == letras2


# ========================================================================
# EJERCICIO 31
# Crea una función que solicite al usuario ingresar una lista de nombres y luego un nombre para buscar en esa lista. Si el nombre está en la lista, imprime un mensaje indicando que fue encontrado; de lo contrario, lanza una excepción.
# ========================================================================

def buscar_nombre_usuario():
    texto = input("Introduce nombres separados por comas: ")
    partes = texto.split(",")
    nombres = []
    for parte in partes:
        nombre = parte.strip()
        if nombre != "":
            nombres.append(nombre)

    buscado = input("¿Qué nombre quieres buscar?: ").strip()
    if buscado in nombres:
        print("Nombre encontrado:", buscado)
        return True
    else:
        raise ValueError("El nombre no está en la lista.")


# ========================================================================
# EJERCICIO 32
# Crea una función que tome un nombre completo y una lista de empleados, busque el nombre en la lista y devuelva el puesto del empleado si se encuentra; de lo contrario, devuelve un mensaje indicando que la persona no trabaja aquí.
# ========================================================================

def buscar_puesto(nombre_completo, empleados):
    for empleado in empleados:
        if empleado["nombre"] == nombre_completo:
            return empleado["puesto"]
    return "La persona no trabaja aquí."


# ========================================================================
# EJERCICIO 33
# Crea una función lambda que sume elementos correspondientes de dos listas dadas.
# ========================================================================

def sumar_correspondientes(numero1, numero2):
    return numero1 + numero2


# Sumo los números que están en la misma posición de las dos listas.
sumar_listas = lambda lista1, lista2: list(map(sumar_correspondientes, lista1, lista2))


# ========================================================================
# EJERCICIO 34
# Crea la clase Arbol
# Define un árbol genérico con un tronco y ramas como atributos.
# Métodos disponibles: crecer_tronco, nueva_rama, crecer_ramas, quitar_rama, info_arbol.
# Código a seguir:
# Inicializar un árbol con un tronco de longitud 1 y una lista vacía de ramas.
# Implementar el método crecer_tronco para aumentar la longitud del tronco en una unidad.
# Implementar el método nueva_rama para agregar una nueva rama de longitud 1 a la lista de ramas.
# Implementar el método crecer_ramas para aumentar en una unidad la longitud de todas las ramas existentes.
# Implementar el método quitar_rama para eliminar una rama en una posición específica.
# Implementar el método info_arbol para devolver información sobre la longitud del tronco, el número de ramas y sus longitudes.
# Caso de uso:
#         a. Crear un árbol.
#         b. Hacer crecer el tronco una unidad.
#         c. Añadir una nueva rama.
#         d. Hacer crecer todas las ramas una unidad.
#         e. Añadir dos nuevas ramas.
#         f. Retirar la rama situada en la posición 2.
#         g. Obtener información sobre el árbol.
# ========================================================================

class Arbol:
    def __init__(self):
        self.tronco = 1
        self.ramas = []

    def crecer_tronco(self):
        self.tronco = self.tronco + 1

    def nueva_rama(self):
        self.ramas.append(1)

    def crecer_ramas(self):
        for i in range(len(self.ramas)):
            self.ramas[i] = self.ramas[i] + 1

    def quitar_rama(self, posicion):
        # Las posiciones de la lista empiezan en 0.
        if type(posicion) != int or posicion < 0 or posicion >= len(self.ramas):
            raise ValueError("La posición de la rama no existe.")
        self.ramas.pop(posicion)

    def info_arbol(self):
        longitudes = []
        for rama in self.ramas:
            longitudes.append(rama)
        informacion = {
            "longitud_tronco": self.tronco,
            "numero_ramas": len(self.ramas),
            "longitudes_ramas": longitudes
        }
        return informacion


# ========================================================================
# EJERCICIO 35
# Crea la clase UsuarioBanco
# Representa a un usuario de un banco con su nombre, saldo y si tiene o no cuenta corriente.
# Métodos: retirar_dinero, transferir_dinero, agregar_dinero.
# Código a seguir:
# Inicializar un usuario con nombre, saldo y un indicador (True o False) de cuenta corriente.
# Implementar retirar_dinero para sustraer dinero del saldo, lanzando un error si no es posible.
# Implementar transferir_dinero para transferir dinero desde otro usuario, lanzando un error en caso de fallo.
# Implementar agregar_dinero para aumentar el saldo del usuario.
# Caso de uso:
#         a. Crear dos usuarios: "Alicia" con saldo inicial de 100 y "Bob" con saldo inicial de 50, ambos con cuenta corriente.
#         b. Agregar 20 unidades al saldo de Bob.
#         c. Transferir 80 unidades de Bob a Alicia.
#         d. Retirar 50 unidades del saldo de Alicia.
# ========================================================================

class UsuarioBanco:
    def __init__(self, nombre, saldo, cuenta_corriente):
        if saldo < 0:
            raise ValueError("El saldo inicial no puede ser negativo.")
        self.nombre = nombre
        self.saldo = saldo
        self.cuenta_corriente = cuenta_corriente

    def retirar_dinero(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser mayor que cero.")
        if cantidad > self.saldo:
            raise ValueError("No hay saldo suficiente para retirar esa cantidad.")
        self.saldo = self.saldo - cantidad

    def transferir_dinero(self, otro_usuario, cantidad):
        # self recibe el dinero; otro_usuario es quien lo envía.
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser mayor que cero.")
        if cantidad > otro_usuario.saldo:
            raise ValueError("El usuario que envía el dinero no tiene saldo suficiente.")

        # Compruebo el dinero antes de cambiar los saldos.
        otro_usuario.saldo = otro_usuario.saldo - cantidad
        self.saldo = self.saldo + cantidad

    def agregar_dinero(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser mayor que cero.")
        self.saldo = self.saldo + cantidad


# ========================================================================
# EJERCICIO 36
# Crea una función llamada procesar_texto
# Procesa un texto según la opción especificada: contar_palabras, reemplazar_palabras o eliminar_palabra.
# Código a seguir:
# Crear una función contar_palabras que cuente el número de veces que aparece cada palabra en el texto y devuelva un diccionario.
# Crear una función reemplazar_palabras para sustituir una palabra_original por una palabra_nueva en el texto y devolver el texto modificado.
# Crear una función eliminar_palabra que elimine una palabra del texto y devuelva el texto sin ella.
# Crear la función procesar_texto que reciba un texto, una opción ("contar", "reemplazar", "eliminar") y un número variable de argumentos según la opción elegida.
# Caso de uso:
# Verificar el funcionamiento completo de procesar_texto.
# ========================================================================

def contar_palabras(texto):
    palabras = texto.split()
    contador = {}
    for palabra in palabras:
        if palabra in contador:
            contador[palabra] = contador[palabra] + 1
        else:
            contador[palabra] = 1
    return contador


def reemplazar_palabras(texto, palabra_original, palabra_nueva):
    resultado = ""
    palabra = ""
    # Voy juntando cada palabra y dejo los espacios y saltos de línea como estaban.
    for caracter in texto:
        if caracter.isspace():
            if palabra != "" and palabra == palabra_original:
                resultado = resultado + palabra_nueva
            else:
                resultado = resultado + palabra
            resultado = resultado + caracter
            palabra = ""
        else:
            palabra = palabra + caracter

    # La última palabra puede no tener ningún espacio después.
    if palabra != "" and palabra == palabra_original:
        resultado = resultado + palabra_nueva
    else:
        resultado = resultado + palabra
    return resultado


def eliminar_palabra(texto, palabra_eliminar):
    # Para quitarla uso la misma función, pero la cambio por un texto vacío.
    return reemplazar_palabras(texto, palabra_eliminar, "")


def procesar_texto(texto, opcion, *argumentos):
    # En argumentos quedan las palabras que hay que cambiar o quitar.
    if opcion == "contar":
        if len(argumentos) != 0:
            raise ValueError("La opción contar no necesita más argumentos.")
        return contar_palabras(texto)
    elif opcion == "reemplazar":
        if len(argumentos) != 2:
            raise ValueError("Debes indicar la palabra original y la nueva.")
        return reemplazar_palabras(texto, argumentos[0], argumentos[1])
    elif opcion == "eliminar":
        if len(argumentos) != 1:
            raise ValueError("Debes indicar la palabra que quieres eliminar.")
        return eliminar_palabra(texto, argumentos[0])
    else:
        raise ValueError("Opción no válida. Usa contar, reemplazar o eliminar.")


# ========================================================================
# EJERCICIO 37
# Genera un programa que nos indique si es de noche, de día o de tarde según la hora proporcionada por el usuario.
# ========================================================================

def momento_del_dia(hora):
    if type(hora) != int or hora < 0 or hora > 23:
        raise ValueError("La hora debe ser un número entero entre 0 y 23.")

    # El enunciado no da las horas de cada franja. Aquí uso los límites de abajo.
    if hora >= 6 and hora < 12:
        return "de día"
    elif hora >= 12 and hora < 20:
        return "de tarde"
    else:
        return "de noche"


def pedir_hora():
    try:
        hora = int(input("Introduce la hora, de 0 a 23: "))
        momento = momento_del_dia(hora)
        print("Es", momento)
        return momento
    except ValueError as error:
        print("Hora no válida:", error)
        return None


# ========================================================================
# EJERCICIO 38
# Escribe un programa que determine qué calificación en texto tiene un alumno según su calificación numérica.
# Reglas:
#         0 - 69: insuficiente
#         70 - 79: bien
#         80 - 89: muy bien
#         90 - 100: excelente
# ========================================================================

def calificacion_texto(nota):
    if type(nota) != int and type(nota) != float:
        raise ValueError("La nota debe ser un número entre 0 y 100.")
    if not (nota >= 0 and nota <= 100):
        raise ValueError("La nota debe estar entre 0 y 100.")

    # También acepto decimales: por ejemplo, 69.5 sigue estando por debajo de 70.
    if nota < 70:
        return "insuficiente"
    elif nota < 80:
        return "bien"
    elif nota < 90:
        return "muy bien"
    else:
        return "excelente"


def pedir_calificacion():
    try:
        nota = float(input("Introduce la calificación, de 0 a 100: "))
        resultado = calificacion_texto(nota)
        print("Calificación:", resultado)
        return resultado
    except ValueError as error:
        print("Calificación no válida:", error)
        return None


# ========================================================================
# EJERCICIO 39
# Escribe una función que tome dos parámetros: figura (una cadena que puede ser "rectangulo", "circulo" o "triangulo") y datos (una tupla con los datos necesarios para calcular el área de la figura).
# ========================================================================

def calcular_area(figura, datos):
    if figura == "rectangulo":
        if len(datos) != 2:
            raise ValueError("El rectángulo necesita base y altura.")
        base = datos[0]
        altura = datos[1]
        if base <= 0 or altura <= 0:
            raise ValueError("Las medidas deben ser mayores que cero.")
        area = base * altura
    elif figura == "circulo":
        if len(datos) != 1:
            raise ValueError("El círculo necesita un radio.")
        radio = datos[0]
        if radio <= 0:
            raise ValueError("El radio debe ser mayor que cero.")
        area = math.pi * radio * radio
    elif figura == "triangulo":
        if len(datos) != 2:
            raise ValueError("El triángulo necesita base y altura.")
        base = datos[0]
        altura = datos[1]
        if base <= 0 or altura <= 0:
            raise ValueError("Las medidas deben ser mayores que cero.")
        area = base * altura / 2
    else:
        raise ValueError("Figura no válida. Usa rectangulo, circulo o triangulo.")
    return area


# ========================================================================
# EJERCICIO 40
# Escribe un programa en Python que utilice condicionales para determinar el monto final de una compra en una tienda en línea, después de aplicar un descuento. El programa debe:
#     a. Solicitar al usuario el precio original de un artículo.
#     b. Preguntar si tiene un cupón de descuento (respuesta sí o no).
#     c. Si la respuesta es sí, solicitar el valor del cupón de descuento.
#     d. Aplicar el descuento al precio original, siempre que el valor del cupón sea válido (mayor a cero).
#     e. Mostrar el precio final de la compra, considerando o no el descuento.
#     f. Usar estructuras de control de flujo (if, elif, else) para llevar a cabo las acciones.
# ========================================================================

def compra_con_descuento():
    try:
        precio = float(input("Introduce el precio original: "))
        if precio < 0:
            raise ValueError("El precio no puede ser negativo.")

        respuesta = input("¿Tienes un cupón de descuento? (sí/no): ").strip().lower()
        if respuesta == "sí" or respuesta == "si":
            # El cupón es una cantidad de dinero, no un porcentaje.
            cupon = float(input("Introduce el importe del cupón: "))
            if cupon > 0:
                precio_final = precio - cupon
                # Una compra no puede tener un precio final negativo.
                if precio_final < 0:
                    precio_final = 0
            else:
                print("Cupón no válido: debe ser mayor que cero. No se aplica descuento.")
                precio_final = precio
        elif respuesta == "no":
            precio_final = precio
        else:
            raise ValueError("Debes responder sí o no.")

        precio_final = round(precio_final, 2)
        print("Precio final:", precio_final)
        return precio_final
    except ValueError as error:
        print("No se ha podido calcular la compra:", error)
        return None


# PROGRAMAS Y CASOS DE USO DEL ENUNCIADO
# Esta parte arranca al ejecutar el archivo, pero no al importarlo.
if __name__ == "__main__":
    print("Los ejercicios 8, 11, 31, 37, 38 y 40 te pedirán datos.")
    print("Para los decimales usa un punto, por ejemplo 12.5.")

    print("\nEjercicio 8")
    dividir_usuario()

    print("\nEjercicio 10")
    print(promedio_con_excepcion([2, 4, 6]))
    try:
        print(promedio_con_excepcion([]))
    except ListaVaciaError as error:
        print("Error controlado:", error)

    print("\nEjercicio 11")
    pedir_edad()

    print("\nEjercicio 18")
    estudiantes = [
        {"nombre": "Ana", "edad": 18, "calificacion": 95},
        {"nombre": "Luis", "edad": 19, "calificacion": 70},
        {"nombre": "Marta", "edad": 18, "calificacion": 90}
    ]
    print(estudiantes_destacados(estudiantes))

    print("\nEjercicio 31")
    try:
        buscar_nombre_usuario()
    except ValueError as error:
        print("Error controlado:", error)

    print("\nEjercicio 34")
    arbol = Arbol()                  # a. Crear el árbol.
    arbol.crecer_tronco()            # b. Tronco: 2.
    arbol.nueva_rama()               # c. Ramas: [1].
    arbol.crecer_ramas()             # d. Ramas: [2].
    arbol.nueva_rama()               # e. Primera rama nueva: [2, 1].
    arbol.nueva_rama()               # e. Segunda rama nueva: [2, 1, 1].
    arbol.quitar_rama(2)             # f. Borramos el índice 2: [2, 1].
    print(arbol.info_arbol())        # g. Información final.

    print("\nEjercicio 35")
    alicia = UsuarioBanco("Alicia", 100, True)
    bob = UsuarioBanco("Bob", 50, True)
    bob.agregar_dinero(20)
    try:
        # Bob tiene 70, así que no puede enviar los 80 que pide el ejemplo.
        alicia.transferir_dinero(bob, 80)
    except ValueError as error:
        print("Transferencia no realizada:", error)
    alicia.retirar_dinero(50)
    print("Saldo de Alicia:", alicia.saldo)
    print("Saldo de Bob:", bob.saldo)

    print("\nEjercicio 36")
    texto = "hola mundo hola Python"
    print(procesar_texto(texto, "contar"))
    print(procesar_texto(texto, "reemplazar", "hola", "adiós"))
    print(procesar_texto(texto, "eliminar", "hola"))

    print("\nEjercicio 37")
    pedir_hora()

    print("\nEjercicio 38")
    pedir_calificacion()

    print("\nEjercicio 40")
    compra_con_descuento()

    print("\nFin de los ejercicios.")
