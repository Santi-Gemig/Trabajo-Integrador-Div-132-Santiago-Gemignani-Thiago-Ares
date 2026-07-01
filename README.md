# Academia del Mate — TP Integrador

Full-stack e-commerce de productos de mate desarrollado como Trabajo Práctico Integrador para la cursada de Programación Web.

## Tecnologías

- **Backend:** Node.js + Express 5, EJS, MySQL, bcrypt, express-session
- **Frontend cliente:** HTML + CSS + JavaScript (fetch a API REST)
- **Frontend backoffice:** EJS con CSS Sakura + estilos personalizados

## Estructura

```
TP Integrador/
├── backend/                 ← Servidor Express (MVC)
│   ├── index.js             ← Punto de entrada
│   ├── database.sql         ← Script de BD con seeds
│   └── src/
│       ├── api/             ← Modelos, controladores, rutas, middlewares
│       ├── views/           ← Plantillas EJS del backoffice
│       └── public/          ← CSS y JS del backoffice
├── home.html                ← Frontend cliente
├── productos.html
├── promos.html
├── carrito.html
├── nosotros.html
├── contacto.html
├── hstyles.css              ← Estilos del frontend cliente
└── assets/                  ← Imágenes del proyecto
```

## Instalación

1. Crear la base de datos con `backend/database.sql`
2. Configurar `.env` en `backend/` con los datos de conexión
3. `cd backend && npm install`
4. `npm start` — servidor en `http://localhost:3000`

## Admin

- URL: `http://localhost:3000/login`
- Email: `admin@academiadelmate.com`
- Contraseña: `admin123`

## Autores

- Santiago Gemignani
- Thiago Ares
