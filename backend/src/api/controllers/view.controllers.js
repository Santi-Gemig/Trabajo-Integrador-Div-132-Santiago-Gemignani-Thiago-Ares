import ProductModels from "../models/product.models.js";

export const indexView = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectAllProducts();

        res.render("index", {
            title: "Dashboard",
            about: "Listado de productos",
            productsArray: rows,
            user: req.session.user
        });

    } catch (error) {
        console.log("Error obteniendo información:", error.message);
        res.status(500).json({ message: "Error interno" });
    }
}

export const getProductView = (req, res) => {
    res.render("get", {
        title: "Consultar",
        about: "Consultar producto por ID",
        user: req.session.user
    });
}

export const createProductView = (req, res) => {
    res.render("post", {
        title: "Crear",
        about: "Crear nuevo producto",
        user: req.session.user
    });
}

export const updateProductView = (req, res) => {
    res.render("put", {
        title: "Modificar",
        about: "Modificar producto",
        user: req.session.user
    });
}

export const deleteProductView = (req, res) => {
    res.render("delete", {
        title: "Eliminar",
        about: "Eliminar producto",
        user: req.session.user
    });
}
