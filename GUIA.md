# Myse · Guía de uso (versión 0.1, base en blanco)

## ¿Qué es Myse?

Myse es una app ligera que se instala en el celular y en la compu, y que funciona sin internet. La idea final es que sea la versión digital de quien la usa: un avatar donde cada parte abre algo de tu vida, como tus pendientes, tus recursos o tus metas.

## ¿Para qué la usamos ahora?

Esta es la primera base, en modo administrador. Sirve para acomodar las cajas de menú en la pantalla y probar cómo se siente el diseño antes de conectarlas a funciones reales.

## Cómo se usa

| Acción | Qué hace |
|---|---|
| **Mantener presionada una caja medio segundo y arrastrar** | Mueve la caja. Al soltar, su esquina encaja en la cuadrícula. |
| **Arrastrar la bolita rosa de la esquina** | Estira o achica la caja, siempre en celdas completas. |
| **Botón +** | Crea una caja nueva en el primer hueco libre. Te pregunta nombre (opcional), ancho, alto y forma (cuadrada o redonda). |
| **Doble toque en una caja** | Abre la edición: cambiar nombre, cambiar tamaño, cambiar forma o borrar. |
| **Borrar** | Pide un segundo toque para confirmar, para no borrar por accidente. |
| **Zonas del avatar** (óvalos amarillos) | Cada una abre un menú: cabeza = Pendientes, pecho = Personal, bolsillo = Recursos, correa = Inventario. En admin se arrastran, se estiran con su bolita y con doble toque se renombran. Avisa si dos se enciman. |
| **Tocar una zona o una caja** | Abre su panel: una hoja que sube desde abajo con el nombre del menú. Se cierra con la X, tocando lo oscuro de afuera o con el botón atrás del cel. Por ahora está vacío. |
| **Botón del candado** | Abierto: ves la cuadrícula, los bordes punteados y las bolitas. Cerrado: así lo vería el usuario final, sin guías y sin poder mover nada. |

## Cómo está hecha

- **index.html:** la pantalla que ves.
- **manifest.json:** la credencial que permite instalarla como app.
- **sw.js:** el encargado que guarda una copia para que abra sin internet.

La pantalla se divide en 8 columnas. Cada caja guarda su lugar como números de la cuadrícula, no en pixeles, así se adapta a cualquier pantalla. Lo que acomodas se guarda en tu propio dispositivo.

## Reglas del proyecto

- Sencillez primero.
- Principio del fusible: si algo falla, se recupera solo sin perder datos.

## Lo que sigue

- Ícono para instalarla.
- Que cada caja abra algo real.
- El avatar 2D como menú principal.
