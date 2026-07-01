import connection from "../database/db.js";

const selectAllProducts = () => {
    const sql = "SELECT id, nombre, imagen, categoria, precio, activo FROM productos";
    return connection.query(sql);
}

const selectActiveProducts = () => {
    const sql = "SELECT id, nombre, imagen, categoria, precio FROM productos WHERE activo = 1";
    return connection.query(sql);
}

const selectProductById = (id) => {
    const sql = "SELECT id, nombre, imagen, categoria, precio, activo FROM productos WHERE id = ?";
    return connection.query(sql, [id]);
}

const insertNewProduct = (nombre, imagen, categoria, precio) => {
    const sql = "INSERT INTO productos (nombre, imagen, categoria, precio, activo) VALUES (?, ?, ?, ?, 1)";
    return connection.query(sql, [nombre, imagen, categoria, precio]);
}

const updateProduct = (nombre, imagen, precio, categoria, activo, id) => {
    const sql = "UPDATE productos SET nombre = ?, imagen = ?, precio = ?, categoria = ?, activo = ? WHERE id = ?";
    return connection.query(sql, [nombre, imagen, precio, categoria, activo, id]);
}

const deleteProduct = (id) => {
    const sql = "DELETE FROM productos WHERE id = ?";
    return connection.query(sql, [id]);
}

export default {
    selectAllProducts,
    selectActiveProducts,
    selectProductById,
    insertNewProduct,
    updateProduct,
    deleteProduct
}
