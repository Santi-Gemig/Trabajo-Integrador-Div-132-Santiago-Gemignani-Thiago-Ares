CREATE DATABASE IF NOT EXISTS academia_del_mate;
USE academia_del_mate;

-- Tabla usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Tabla productos
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    imagen VARCHAR(500) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    activo TINYINT(1) DEFAULT 1
);

-- Tabla ventas
CREATE TABLE ventas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(100) NOT NULL,
    fecha DATETIME NOT NULL,
    precio_total DECIMAL(10,2) NOT NULL
);

-- Tabla ventas_productos
CREATE TABLE ventas_productos (
    id_venta INT NOT NULL,
    id_producto INT NOT NULL,
    PRIMARY KEY (id_venta, id_producto),
    FOREIGN KEY (id_venta) REFERENCES ventas(id) ON DELETE CASCADE,
    FOREIGN KEY (id_producto) REFERENCES productos(id) ON DELETE CASCADE
);

-- Insert admin user (password: admin123)
INSERT INTO usuarios (nombre, email, password, es_admin) VALUES
('Admin', 'admin@academiadelmate.com', '$2b$10$Njl31qGzA2/JxI5xpkYUI.m.BFOjHFHHUOwvspzYFysGyBHrLP6zC', 1);

-- Insert productos de ejemplo
INSERT INTO productos (nombre, imagen, categoria, precio, activo) VALUES
('Mate Imperial', './assets/Mates/ec3c757f68f78560d8477165abcbdf57-removebg-preview.png', 'mate', 4500.00, 1),
('Mate Torpedo', './assets/Mates/torpedo.png', 'mate', 3800.00, 1),
('Yerba Canarias', './assets/Yerbas/Canarias-removebg-preview.png', 'yerba', 1200.00, 1),
('Yerba Playadito', './assets/Yerbas/playadito.png', 'yerba', 900.00, 1),
('Termo Stanley 1L', './assets/Termos/Termo portada.png', 'termo', 15000.00, 1),
('Termo Lumilagro', './assets/Termos/lumilagro.png', 'termo', 8500.00, 1),
('Bombilla Pico Loro', './assets/Bombillas/Bombilla portada.png', 'bombilla', 2500.00, 1),
('Bombilla Cuchara', './assets/Bombillas/cuchara.png', 'bombilla', 1800.00, 1),
('Matera Cuero', './assets/Materas/Matera portada.png', 'matera', 6500.00, 1),
('Matera Lona', './assets/Materas/lona.png', 'matera', 4200.00, 1),
('Pack Mate + Yerba', './assets/Mates/ec3c757f68f78560d8477165abcbdf57-removebg-preview.png', 'promo', 5200.00, 1),
('Pack Termo + Mate', './assets/Termos/Termo portada.png', 'promo', 18500.00, 1),
('Combo Completo', './assets/Mates/ec3c757f68f78560d8477165abcbdf57-removebg-preview.png', 'promo', 22000.00, 1);
