import { Router } from "express";
import { createProductView, deleteProductView, getProductView, indexView, updateProductView } from "../controllers/view.controllers.js";
import { requireLogin } from "../middlewares/middlewares.js";

const router = Router();

router.get("/index", requireLogin, indexView);
router.get("/consultar", requireLogin, getProductView);
router.get("/crear", requireLogin, createProductView);
router.get("/modificar", requireLogin, updateProductView);
router.get("/eliminar", requireLogin, deleteProductView);

export default router;
