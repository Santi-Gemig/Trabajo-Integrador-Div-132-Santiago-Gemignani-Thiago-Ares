const loggerURL = (req, res, next) => {
    const fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
}

const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    req.id = id;
    next();
}

const categoriasValidas = ["mate", "yerba", "termo", "bombilla", "matera"];
const validateProduct = (req, res, next) => {
    const { nombre, precio, categoria } = req.body;
    const errores = [];

    if (!nombre || !categoria || !precio) {
        errores.push("Datos inválidos, asegurate de incluir todos los campos");
    }

    if (typeof nombre !== "string" || nombre.trim().length < 2) {
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if (typeof precio !== "number" || precio <= 0) {
        errores.push("El precio debe ser un número mayor a 0");
    }

    if (!categoriasValidas.includes(categoria)) {
        errores.push("Categoría inválida");
    }

    if (errores.length > 0) {
        return res.status(400).json({ message: "Datos inválidos", errores });
    }

    next();
}

const requireLogin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    next();
}

export {
    loggerURL,
    validateId,
    validateProduct,
    requireLogin
}
