# P-01 · Pedido a dev: Deportista

## Qué se pide
Identificador estable de deportista en resultados y servicio de ficha (foto, nacimiento, club, disciplina).

## Qué hace la demo mientras tanto
- **Supuesto · deportista** (`dep-id`, en todos los eventos): La API solo trae el nombre: el identificador se arma con nombre y delegación. Dos homónimos de la misma delegación se verían como una sola persona.
- **Supuesto · deportista** (`dep-perfil`, en todos los eventos): Foto, fecha de nacimiento y club no existen en la API. No se inventan.

## Dónde vive
El índice del explorador (`shared/explorador/indice.js`) marca cada entidad afectada con el id del supuesto. La landing ya no lo muestra en pantalla: la marca se retiró el 14-dic-2026 y el detalle quedó en este documento.
