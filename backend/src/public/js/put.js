const contenedorProductos = document.getElementById("contenedor-productos");
const getProductForm = document.getElementById("getProduct-form");
const contenedorForm = document.getElementById("contenedor-form");
const urlBase = "http://localhost:3000/api/products";

getProductForm.addEventListener("submit", async event => {
    event.preventDefault();

    const idProd = event.target.idProd.value.trim();

    if (!idProd) {
        mostrarMensaje("error", "Ingresá un ID válido");
        return;
    }

    try {
        const response = await fetch(`${urlBase}/${idProd}`);
        const datos = await response.json();

        if (!response.ok) {
            mostrarMensaje("error", datos.message);
            return;
        }

        const producto = datos.payload[0];
        renderizarProducto(producto);

    } catch (error) {
        console.error("Error al obtener el producto:", error);
        mostrarMensaje("error", "Error de conexión con el servidor");
    }
});

function renderizarProducto(producto) {
    let htmlProducto = `
    <ul>
        <li class="lista-producto">
            <img src="${producto.imagen.replace('./', '/')}" alt="${producto.nombre}">
            <p>Id: ${producto.id} / Nombre: ${producto.nombre} / <strong>Precio: $${producto.precio}</strong></p>
            <input type="button" id="updateProduct-button" value="Actualizar Producto">
        </li>
    </ul>`;

    contenedorProductos.innerHTML = htmlProducto;

    document.getElementById("updateProduct-button").addEventListener("click", event => {
        event.stopPropagation();
        if (confirm("¿Querés actualizar este producto?")) {
            formularioPutProducto(producto);
        }
    });
}

function mostrarMensaje(tipo, mensaje) {
    contenedorForm.innerHTML = "";
    contenedorProductos.innerHTML = `<p class="mensaje mensaje-${tipo}">${mensaje}</p>`;
}

function formularioPutProducto(producto) {
    const categorias = ["mate", "yerba", "termo", "bombilla", "matera"];
    let optionsHtml = categorias.map(cat =>
        `<option value="${cat}" ${producto.categoria === cat ? 'selected' : ''}>${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>`
    ).join("");

    const htmlForm = `
    <hr>
    <form id="updateProduct-form" class="form-alta">
        <input type="hidden" name="id" value="${producto.id}">
        <label for="nameProd">Nombre</label>
        <input type="text" name="nombre" id="nameProd" value="${producto.nombre}" required>
        <label for="imageProd">URL Imagen</label>
        <input type="text" name="imagen" id="imageProd" value="${producto.imagen}" required>
        <label for="categoryProd">Categoría</label>
        <select name="categoria" id="categoryProd" required>${optionsHtml}</select>
        <label for="priceProd">Precio</label>
        <input type="number" name="precio" id="priceProd" value="${producto.precio}" step="0.01" required>
        <label for="activeProd">Activo</label>
        <select name="activo" id="activeProd">
            <option value="1" ${producto.activo == 1 ? 'selected' : ''}>Activo</option>
            <option value="0" ${producto.activo == 0 ? 'selected' : ''}>Inactivo</option>
        </select>
        <div><input type="submit" value="Actualizar producto"></div>
    </form>`;

    contenedorForm.innerHTML = htmlForm;

    document.getElementById("updateProduct-form").addEventListener("submit", event => {
        actualizarProducto(event);
    });
}

async function actualizarProducto(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    data.precio = Number(data.precio);
    data.activo = Number(data.activo);

    try {
        const response = await fetch("http://localhost:3000/api/products/", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            mostrarMensaje("error", result.message);
            return;
        }

        mostrarMensaje("exito", result.message);

    } catch (error) {
        console.error(error);
        mostrarMensaje("error", "Error al actualizar el producto");
    }
}
