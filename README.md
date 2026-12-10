# Practica_Panel - Panel de Admin de Productos

Actividad práctica de JavaScript enfocada en manipulación del DOM, eventos, validaciones y persistencia de datos en el navegador mediante `localStorage`.

## Enunciado del Desafío

Construir un panel de administración para una tienda. Desde ahí se debe poder **agregar productos** y **filtrarlos por categoría**.

**Lo más importante:** todo lo que agregues tiene que guardarse en `localStorage`. Si recargás la página, los productos tienen que seguir ahí.

#### Datos iniciales de ejemplo:

```
let productos = [
  { id: 1, nombre: "Teclado", precio: 25000, categoria: "perifericos" },
  { id: 2, nombre: "Monitor", precio: 180000, categoria: "pantallas" },
];

```

### Paso 1: Pensar la lógica

Antes de tocar el HTML, armar estas funciones en JS:

* **`agregarProducto(nombre, precio, categoria)`**: crea el producto con un `id` automático. Tiene que validar que el nombre no esté vacío, que el precio sea mayor a `0`, que la categoría esté completa y que no exista otro producto con el mismo nombre.

* **`filtrarPorCategoria(categoria)`**: devuelve solo los productos de esa categoría. Si recibe `"todas"`, devuelve todos.

* **`obtenerCategorias()`**: devuelve las categorías sin repetir. *(Pista: `map` + `Set`)*

### Paso 2: Armar la interfaz

* Un formulario con **nombre**, **precio** y **categoría**.

* Un `<select>` para filtrar. Sus opciones se generan solas a partir de los productos: si agregás una categoría nueva, aparece en el select sin tocar el HTML.

* Una lista o tabla que se actualiza cuando agregás un producto o cambiás el filtro.

* Los errores se muestran en pantalla *(nada de `alert`)*.

### Paso 3: Guardar en `localStorage`

* Cada vez que agregás un producto, guardá el array completo con `JSON.stringify`.

* Al abrir la página, leé los datos con `JSON.parse`. Si no hay nada guardado, usá los productos de ejemplo.

* Usá `try/catch` por si los datos guardados están rotos.

* Probá recargar: los productos nuevos y las categorías del select tienen que seguir ahí.

### Entrega

1. Subir el proyecto a un repositorio público de GitHub.

2. Compartir el link del repositorio para su revisión.

## 🛠️ Estructura del Proyecto

```
Practica_Panel/
├── index.html        # Estructura principal con Bootstrap 6
├── css/
│   └── styles.css    # Estilos personalizados
├── js/
│   └── app.js        # Lógica de negocio, manejo del DOM y localStorage
└── README.md         # Documentación y consigna del desafío

```