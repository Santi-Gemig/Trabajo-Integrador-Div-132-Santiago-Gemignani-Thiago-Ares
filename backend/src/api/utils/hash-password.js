import bcrypt from "bcrypt";
import connection from "../database/db.js";

const hashExistingPassword = async () => {
    try {
        const [rows] = await connection.query("SELECT id, password FROM usuarios WHERE id = 1");
        if (rows.length === 0) {
            console.log("No se encontró el usuario admin");
            process.exit(0);
        }

        const user = rows[0];
        const isAlreadyHashed = user.password.startsWith("$2b$");

        if (isAlreadyHashed) {
            console.log("La contraseña ya está hasheada");
        } else {
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(user.password, saltRounds);
            await connection.query("UPDATE usuarios SET password = ? WHERE id = ?", [hashedPassword, user.id]);
            console.log("Contraseña hasheada correctamente");
        }

        process.exit(0);

    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

hashExistingPassword();
