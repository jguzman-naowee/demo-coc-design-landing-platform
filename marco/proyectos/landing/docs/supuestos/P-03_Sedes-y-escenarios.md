# P-03 · Pedido a dev: Sedes y escenarios

## Qué se pide
Escenario por ronda y catálogo de sedes con sus escenarios, dirección y coordenadas.

## Qué hace la demo mientras tanto
- **Supuesto · escenario** (`esc-real`, en el evento real (Santa Fe)): La API trae el escenario vacío en todas las rondas: este nombre es ilustrativo y se asigna por deporte.
- **Supuesto · escenario** (`esc-sintetico`, en los eventos de muestra): Evento de muestra: el escenario se toma de las sedes del evento según el tipo de deporte.
- **Supuesto · sede** (`sede-complejo`, en todos los eventos): No hay catálogo de sedes: la agrupación de escenarios en sedes es ilustrativa.
- **Supuesto · sede** (`sede-ubicacion`, en todos los eventos): Dirección y mapa por confirmar.

## Dónde vive
El índice del explorador (`shared/explorador/indice.js`) marca cada entidad afectada con el id del supuesto. La landing ya no lo muestra en pantalla: la marca se retiró el 14-dic-2026 y el detalle quedó en este documento.
