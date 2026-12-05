let productos = [
  {
    id: 1,
    nombre: "Teclado",
    precio: 25000,
    categoria: "perifericos",
  },
  {
    id: 2,
    nombre: "Monitor",
    precio: 180000,
    categoria: "pantallas",
  },
];

function agregarProducto(nombre = "", precio = "", categoria = "") {
  const nombreValido = nombre.trim();
  const categoriaValida = categoria.trim().toLowerCase();
  const precioFinal = Number(precio);

  if (nombreValido === "") {
    document.writeln("Nombre invalido");
  }

  if (isNaN(precioFinal) || precioFinal <= 0) {
    document.writeln("El precio tiene que ser mayor a 0");
  }

  if (categoriaValida === "") {
    document.writeln("La categoría tiene que ser valida");
  }

  let banderaProducto = false;

  for (let i = 0; i < productos.length; i++) {
    if (productos[i].nombre.toLowerCase() === nombreValido.toLowerCase()) {
      banderaProducto = true;
    }
    if (banderaProducto) {
      document.writeln("Ya existe un Producto Identico");
    }
  }

  const nuevoId = (productos[productos.length - 1]?.id || 0) + 1;

  const nuevoProducto = {
    id: nuevoId,
    nombre: nombreValido,
    precio: precioFinal,
    categoria: categoriaValida,
  };

  productos.push(nuevoProducto);
  return nuevoProducto;
}

function filtrarCategoria(categoria = "") {
  if (categoria === "todas") {
    return productos;
  }

  let productosfiltrados = [];

  for (let i = 0; i < productos.length; i++) {
    if (productos[i].categoria.toLowerCase() === categoria.toLowerCase()) {
      productosfiltrados.push(productos[i]);
    }
  }

  return productosfiltrados;
}

const obtenerCategoria = (categoria = "") => {
  const categoriaFinalValida = new Set(productos.map((prod) => prod.categoria));
  const arrayCategorias = "";
  arrayDeCategorias = Array.from(categoriaFinalValida); //From pq Set devuelve objeto y hay q convertir a String

  return categoriaFinalValida;
};
