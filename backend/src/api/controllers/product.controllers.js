import ProductModels from "../models/product.models.js";

export const getAllProducts = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectAllProducts();

        if (rows.length === 0) {
            return res.status(404).json({ message: "No se encontraron productos" });
        }

        res.status(200).json({
            payload: rows,
            total: rows.length
        });

    } catch (error) {
        console.log("Error obteniendo productos:", error);
        res.status(500).json({ message: "Error interno al obtener productos" });
    }
}

export const getActiveProducts = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectActiveProducts();

        if (rows.length === 0) {
            return res.status(404).json({ message: "No se encontraron productos activos" });
        }

        res.status(200).json({
            payload: rows,
            total: rows.length
        });

    } catch (error) {
        console.log("Error obteniendo productos activos:", error);
        res.status(500).json({ message: "Error interno al obtener productos" });
    }
}

export const getProductById = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectProductById(req.id);

        if (rows.length === 0) {
            return res.status(404).json({
                message: `No se encontró producto con id ${req.id}`
            });
        }

        res.status(200).json({ payload: rows });

    } catch (error) {
        console.log(`Error obteniendo producto con id ${req.id}:`, error.message);
        res.status(500).json({ message: `Error interno al obtener producto con id ${req.id}` });
    }
}

export const createProduct = async (req, res) => {
    try {
        const { nombre, imagen, categoria, precio } = req.body;

        const [rows] = await ProductModels.insertNewProduct(nombre, imagen, categoria, precio);

        res.status(201).json({
            message: "Producto creado con éxito",
            productId: rows.insertId
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

export const modifyProduct = async (req, res) => {
    try {
        const { id, nombre, imagen, precio, categoria, activo } = req.body;

        if (!nombre || !imagen || !precio || !categoria) {
            return res.status(400).json({
                message: "Todos los campos son requeridos"
            });
        }

        const [result] = await ProductModels.updateProduct(nombre, imagen, precio, categoria, activo, id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No se encontró el producto" });
        }

        return res.status(200).json({ message: "Producto actualizado correctamente" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

export const removeProduct = async (req, res) => {
    try {
        await ProductModels.deleteProduct(req.id);

        res.status(200).json({
            message: `Producto con id ${req.id} eliminado exitosamente`
        });

    } catch (error) {
        console.log("Error en petición DELETE:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
}
