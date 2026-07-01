import SaleModels from "../models/sale.models.js";

export const createSale = async (req, res) => {
    try {
        const { nombre_usuario, productos, precio_total } = req.body;

        if (!nombre_usuario || !productos || productos.length === 0 || !precio_total) {
            return res.status(400).json({ message: "Datos de venta incompletos" });
        }

        const [saleResult] = await SaleModels.insertSale(nombre_usuario, precio_total);
        const idVenta = saleResult.insertId;

        for (const producto of productos) {
            await SaleModels.insertSaleProduct(idVenta, producto.id);
        }

        res.status(201).json({
            message: "Venta registrada con éxito",
            saleId: idVenta
        });

    } catch (error) {
        console.log("Error creando venta:", error);
        res.status(500).json({ message: "Error interno al crear la venta" });
    }
}
