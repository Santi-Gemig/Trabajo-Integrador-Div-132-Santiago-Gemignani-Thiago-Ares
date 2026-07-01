const contenedorProductos = document.getElementById("contenedor-productos");
const getProductForm = document.getElementById("getProduct-form");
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
        const data = await response.json();

        if (!response.ok) {
            mostrarMensaje("error", data.message);
            return;
        }

        const producto = data.payload[0];

        const htmlProducto = `
            <ul>
                <li class="lista-producto">
                    <img src="${producto.imagen.replace('./', '/')}" alt="${producto.nombre}">
                    <p>Id: ${producto.id} / Nombre: ${producto.nombre} / <strong>Precio: $${producto.precio}</strong> / ${producto.activo ? 'Activo' : 'Inactivo'}</p>
                </li>
            </ul>
        `;

        contenedorProductos.innerHTML = htmlProducto;

    } catch (error) {
        console.error("Error al obtener producto:", error);
        mostrarMensaje("error", "Error de conexión con el servidor");
    }
});

function mostrarMensaje(tipo, mensaje) {
    contenedorProductos.innerHTML = `<p class="mensaje mensaje-${tipo}">${mensaje}</p>`;
}
