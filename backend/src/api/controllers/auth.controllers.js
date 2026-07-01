import connection from "../database/db.js";
import bcrypt from "bcrypt";

export const loginView = (req, res) => {
    res.render("login", {
        title: "Login",
        about: "Introducí tus credenciales"
    });
}

export const processLoginInfo = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render("login", {
                title: "Login",
                about: "Introducí tus credenciales",
                error: "Faltan campos en el formulario"
            });
        }

        const sql = "SELECT * FROM usuarios where email = ?";
        const [rows] = await connection.query(sql, [email]);

        if (rows.length === 0) {
            return res.render("login", {
                title: "Login",
                about: "Introducí tus credenciales",
                error: "No existe el usuario"
            });
        }

        const user = rows[0];
        const match = await bcrypt.compare(password, user.password);

        if (match) {
            req.session.user = {
                id: user.id,
                name: user.nombre,
                email: user.email
            };
            res.redirect("/dashboard/index");
        } else {
            return res.render("login", {
                title: "Login",
                about: "Introducí tus credenciales",
                error: "Password inválido"
            });
        }

    } catch (error) {
        console.log(error);
    }
}

export const destroyLogin = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.log("Error al destruir la sesion: ", error);
            return res.status(500).json({ message: "Error al cerrar la sesion" });
        }
        res.redirect("/login");
    })
}
