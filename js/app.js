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

const guardarDatosLocalStorage = () => {
  const productosString = JSON.stringify(productos);
  localStorage.setItem("productos", productosString);
};

const cargarDatosLocalStorage = () => {
  try {
    const productosGuardados = localStorage.getItem("productos");
    if (productosGuardados) {
      productos = JSON.parse(productosGuardados);
    } else {
      guardarDatosLocalStorage();
    }
  } catch (error) {
    console.error("Error al leer localStorage", error);
  }
};

cargarDatosLocalStorage();

function agregarProducto(nombre = "", precio = "", categoria = "") {
  const nombreValido = nombre.trim();
  const categoriaValida = categoria.trim().toLowerCase();
  const precioFinal = Number(precio);

  if (nombreValido === "") {
    console.log("Nombre inválido");
    return;
  }

  if (isNaN(precioFinal) || precioFinal <= 0) {
    console.log("El precio tiene que ser mayor a 0");
    return;
  }

  if (categoriaValida === "") {
    console.log("La categoría tiene que ser válida");
    return;
  }

  let banderaProducto = false;

  for (let i = 0; i < productos.length; i++) {
    if (productos[i].nombre.toLowerCase() === nombreValido.toLowerCase()) {
      banderaProducto = true;
    }
    if (banderaProducto) {
      console.log("Ya existe un Producto Identico");
      return;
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
  guardarDatosLocalStorage();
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
  const arrayDeCategorias = Array.from(categoriaFinalValida);

  return arrayDeCategorias;
};

const formProducto = document.getElementById("form-producto");
const inputNombre = document.getElementById("input-nombre");
const inputPrecio = document.getElementById("input-precio");
const inputCategoria = document.getElementById("input-categoria");
const mensajeError = document.getElementById("mensaje-error");
const selectFiltro = document.getElementById("filtro-categoria");
const listaProductos = document.getElementById("lista-productos");

const llenarTabla = (arrayProductos) => {
  listaProductos.innerHTML = arrayProductos
    .map(
      (prod) => `
        <tr>
          <td>${prod.id}</td>
          <td>${prod.nombre}</td>
          <td>$${prod.precio}</td>
          <td>${prod.categoria}</td>
        </tr>
      `,
    )
    .join("");
};

const llenarSelect = () => {
  const categorias = obtenerCategoria();

  selectFiltro.innerHTML =
    `<option value="todas">Todas las categorías</option>` +
    categorias
      .map(
        (categoria_final) =>
          `<option value="${categoria_final}">${categoria_final}</option>`,
      )
      .join("");
};
formProducto.addEventListener("submit", (e) => {
  e.preventDefault();

  const resultado = agregarProducto(
    inputNombre.value,
    inputPrecio.value,
    inputCategoria.value,
  );

  if (typeof resultado === "string") {
    mensajeError.textContent = resultado;
    return;
  }

  mensajeError.textContent = "";
  formProducto.reset();
  llenarSelect();
  llenarTabla(productos);
});

selectFiltro.addEventListener("change", (e) => {
  const filtrados = filtrarCategoria(e.target.value);
  llenarTabla(filtrados);
});

llenarSelect();
llenarTabla(productos);
