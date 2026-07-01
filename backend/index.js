import express from "express";
const app = express();
import environments from "./src/api/config/environments.js";
import { authRoutes, productRoutes, viewRoutes, saleRoutes, userRoutes } from "./src/api/routes/index.js";
import cors from "cors";
import { loggerURL } from "./src/api/middlewares/middlewares.js";
import { join, __dirname } from "./src/api/utils/index.js";
import session from "express-session";

const { port, session_key } = environments;
const PORT = port;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerURL);
app.use(express.static(join(__dirname, "src/public")));
app.use(express.static(join(__dirname, "..")));

// EJS
app.set("view engine", "ejs");
app.set("views", join(__dirname, "src/views"));

// Sessions
app.use(session({
    secret: session_key,
    resave: false,
    saveUninitialized: true
}));

// Rutas API
app.use("/api/products", productRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/users", userRoutes);

// Rutas vistas backoffice
app.use("/dashboard", viewRoutes);

// Rutas auth
app.use("/login", authRoutes);

// Ruta raíz
app.get("/", (req, res) => {
    res.send("API Academia del Mate - TP Integrador");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
