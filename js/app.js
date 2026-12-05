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

function agregarProducto(nombre = "", precio = 0, categoria = "") {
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
