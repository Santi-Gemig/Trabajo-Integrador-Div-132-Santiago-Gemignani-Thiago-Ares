const contenedorProductos = document.getElementById("contenedor-productos");
const postProductForm = document.getElementById("postProduct-form");
const postUserForm = document.getElementById("postUser-form");

function validarFormulario(data) {
    const errores = [];

    if (!data.nombre || data.nombre.trim().length < 2) {
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if (!data.precio || isNaN(data.precio) || Number(data.precio) <= 0) {
        errores.push("El precio debe ser un número mayor a 0");
    }

    if (!data.categoria) {
        errores.push("Debe seleccionarse una categoría");
    }

    return errores;
}

function mostrarMensaje(tipo, mensaje) {
    contenedorProductos.innerHTML = `<p class="mensaje mensaje-${tipo}">${mensaje}</p>`;
}

postProductForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    data.precio = Number(data.precio);

    const errores = validarFormulario(data);
    if (errores.length > 0) {
        mostrarMensaje("error", errores.join(" | "));
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/api/products/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            mostrarMensaje("error", result.message);
            return;
        }

        mostrarMensaje("exito", `${result.message} (ID: ${result.productId})`);
        event.target.reset();

    } catch (error) {
        console.error("Error al enviar los datos:", error);
        mostrarMensaje("error", "Error al procesar la solicitud");
    }
});

postUserForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.table(data);

    const jsonData = JSON.stringify(data);

    try {
        const response = await fetch("http://localhost:3000/api/users/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: jsonData
        });

        const result = await response.json();

        if (!response.ok) {
            mostrarMensaje("error", result.message);
            return;
        }

        mostrarMensaje("exito", `${result.message} (ID: ${result.userId})`);
        event.target.reset();

    } catch (error) {
        console.error("Error al enviar los datos:", error);
        mostrarMensaje("error", "Error al procesar la solicitud");
    }
});
