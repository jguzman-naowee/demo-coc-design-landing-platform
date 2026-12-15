# CH-016 · La pestaña Deportes pasa a ser una lista de deportes desplegable: al abrir uno se ven sus pruebas agrupadas por género en columnas, con accesos a «Calendario y resultados» y a la ficha del deporte

| | |
|---|---|
| **Tipo** | Rompe |
| **Fecha** | 2026-12-15 |
| **App** | Landing |
| **Dónde verlo** | `deportes` |

## 1. Qué pasaba

La pestaña era un maestro-detalle: lista de deportes a la izquierda y, a la derecha, una tabla de pruebas con chip de género, estado (Finalizada / Programada), filtro de género, buscador de pruebas y paginación. En móvil el detalle se abría en un modal.

## 2. Por qué afectaba el flujo

Se parecía demasiado a Calendario y resultados, y la prueba se llevaba el protagonismo: cada fila en caja, con chip y estado, pesaba más que el propio deporte y que la lista de deportes.

## 3. Cómo entra ahora

1. La pestaña muestra los deportes del evento como filas grandes: ícono, nombre, número de pruebas y géneros.
2. Al tocar uno se despliega un bloque con el ícono grande, el nombre, el resumen (pruebas, fases si hay más de una por prueba, sede) y dos accesos: «Calendario y resultados» y «Ficha del deporte».
3. Debajo, las pruebas agrupadas por género en columnas separadas por una línea vertical. Cada fila lleva a la ficha de la prueba (o a su día en el calendario si no tiene ficha).
4. Un solo deporte abierto a la vez; queda en la URL, así un enlace que trae un deporte lo abre directo. En pantallas angostas las columnas se apilan.

Diseño aprobado en el canvas «Deportes: el deporte como protagonista» (versión C, con divisor vertical, bloque redondeado y sin líneas cruzando el bloque abierto).

## 5. Qué se necesita en el front

- `landing/tabs/deportes.js` reescrito como acordeón; estilos nuevos `.lp-ac-*` al final de `landing/tabs/tabs.css`. Los estilos viejos `.lp-dp-*` quedaron sin uso.
- Salen: tabla de estado, filtro de género, buscador de pruebas, paginación y modal de móvil (DC-197).
- `landing/fichas/fichas.js` expone `LPX.pruebaHref` y `LPX.depHref` para que toda la fila sea un único enlace.

## 7. Preguntas abiertas

- ¿Hace falta recuperar algún filtro (género) o el buscador de pruebas en eventos con muchas pruebas, o basta con Calendario y resultados?
- ¿El acordeón debe abrir el primer deporte por defecto? Hoy arranca todo cerrado.

## 8. Cómo se probó

Verificado leyendo el código y con la sintaxis del JS validada; la revisión visual (abrir/cerrar, divisores, móvil) la hace Jorge en `localhost:4300/landing/`.
