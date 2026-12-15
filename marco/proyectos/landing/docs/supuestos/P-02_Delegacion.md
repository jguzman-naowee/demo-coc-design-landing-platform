# P-02 · Pedido a dev: Delegación

## Qué se pide
Renombrar «delegation» (hoy trae el nombre del deportista) a «athlete_name» y agregar la delegación como entidad: id, nombre, tipo (país, municipio, independiente) y país opcional.

## Qué hace la demo mientras tanto
- **Supuesto · deportista** (`dep-sindelegacion`, en el evento real (Santa Fe)): El resultado no trae delegación para este nombre.
- **Supuesto · delegacion** (`delegacion-entidad`, en todos los eventos): La API no tiene delegaciones: se derivan del código de país. Toda delegación es hoy de tipo país.

## Dónde vive
El índice del explorador (`shared/explorador/indice.js`) marca cada entidad afectada con el id del supuesto. La landing ya no lo muestra en pantalla: la marca se retiró el 14-dic-2026 y el detalle quedó en este documento.
