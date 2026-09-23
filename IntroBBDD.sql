-- PROYECTO 4: SQL
-- Base utilizada: demo-small-en-20170815.sql (vuelos de Rusia).
-- Descarga de esta versión: https://edu.postgrespro.com/demo-small-en.zip
-- Las consultas se pueden ejecutar una a una en la base demo.
-- bookings es el esquema que contiene las tablas.


-- EJERCICIO 1
-- Recuperar los vuelos y su identificador que tengan el estado On Time.
-- Saco el id y también el número del vuelo.

SELECT flight_id, flight_no
FROM bookings.flights
WHERE status = 'On Time';


-- EJERCICIO 2
-- Extraer todas las columnas de las reservas cuyo total sea mayor
-- que 1.000.000 de rublos.
-- Con * saco todas las columnas. Escribo el millón sin puntos.

SELECT *
FROM bookings.bookings
WHERE total_amount > 1000000;


-- EJERCICIO 3
-- Extraer todas las columnas de los modelos de aviones disponibles.
-- En esta base la tabla se llama aircrafts_data, con una s.

SELECT *
FROM bookings.aircrafts_data;


-- EJERCICIO 4
-- Extraer los identificadores de los vuelos que han volado
-- con un Boeing 737, cuyo código de modelo es 733.
-- Aquí entiendo "han volado" como que el avión ya ha salido.
-- Compruebo que tenga una salida real en actual_departure.

SELECT flight_id
FROM bookings.flights
WHERE aircraft_code = '733'
  AND actual_departure IS NOT NULL;


-- EJERCICIO 5
-- Mostrar toda la información de los tickets de las personas llamadas Irina.
-- Uso ILIKE porque el nombre puede estar en mayúsculas.
-- Dejo un espacio después de Irina para separar el nombre del apellido.
-- El % sirve para cualquier apellido; también incluyo el nombre sin apellido.

SELECT *
FROM bookings.tickets
WHERE passenger_name ILIKE 'Irina %'
   OR passenger_name ILIKE 'Irina';


-- EJERCICIO 6 (OPCIONAL)
-- Mostrar las ciudades que tienen más de un aeropuerto.
-- Cojo el nombre en inglés con ->> 'en'.
-- Agrupo por ciudad y me quedo con las que tienen más de un aeropuerto.

SELECT city ->> 'en' AS ciudad, COUNT(*) AS numero_aeropuertos
FROM bookings.airports_data
GROUP BY city ->> 'en'
HAVING COUNT(*) > 1;


-- EJERCICIO 7 (OPCIONAL)
-- Mostrar el número de vuelos por modelo de avión.
-- Junto las dos tablas por aircraft_code.
-- Uso LEFT JOIN para que salga también un modelo que no tenga vuelos.
-- Cuento flight_id para que, si no hay vuelos, salga 0.
-- Aquí cuento todos los vuelos, tengan el estado que tengan.

SELECT aircrafts_data.aircraft_code,
       aircrafts_data.model ->> 'en' AS modelo,
       COUNT(flights.flight_id) AS numero_vuelos
FROM bookings.aircrafts_data
LEFT JOIN bookings.flights
    ON aircrafts_data.aircraft_code = flights.aircraft_code
GROUP BY aircrafts_data.aircraft_code, aircrafts_data.model;


-- EJERCICIO 8 (OPCIONAL)
-- Mostrar las reservas que contienen más de un billete.
-- book_ref me dice a qué reserva pertenece cada billete.
-- Cuento los billetes de cada reserva y me quedo con las que tienen más de uno.

SELECT book_ref, COUNT(*) AS numero_billetes
FROM bookings.tickets
GROUP BY book_ref
HAVING COUNT(*) > 1;


-- EJERCICIO 9 (OPCIONAL)
-- Mostrar los vuelos cuyo retraso real de salida sea superior a una hora.
-- Resto la hora prevista a la hora a la que salió de verdad.
-- Solo saco los que pasan de una hora de retraso. Los que aún no han salido no salen aquí.

SELECT flight_id,
       flight_no,
       scheduled_departure,
       actual_departure,
       actual_departure - scheduled_departure AS retraso
FROM bookings.flights
WHERE actual_departure - scheduled_departure > INTERVAL '1 hour';
