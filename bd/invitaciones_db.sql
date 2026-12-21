CREATE DATABASE invitaciones_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE invitaciones_db;

CREATE TABLE paquetes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  activo TINYINT(1) DEFAULT 1
);

CREATE TABLE eventos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  paquete_id INT,
  tipo ENUM('boda','xv','bautizo','cumpleanos','otro') NOT NULL,
  titulo VARCHAR(150) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  fecha DATETIME,
  lugar VARCHAR(200),
  mapa_url VARCHAR(500),
  mensaje TEXT,
  color_principal VARCHAR(20) DEFAULT '#b08968',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (paquete_id) REFERENCES paquetes(id)
);

CREATE TABLE rsvp (
  id INT AUTO_INCREMENT PRIMARY KEY,
  evento_id INT NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  pases INT DEFAULT 1,
  asistira TINYINT(1) DEFAULT 1,
  mensaje TEXT,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (evento_id) REFERENCES eventos(id)
);

INSERT INTO paquetes (nombre, descripcion, precio) VALUES
('Básico', 'Datos del evento, mapa y cuenta regresiva', 499),
('Plus', 'Básico + galería de fotos y RSVP', 899),
('Premium', 'Plus + música, mesa de regalos y diseño personalizado', 1499);

INSERT INTO eventos (paquete_id, tipo, titulo, slug, fecha, lugar)
VALUES (2, 'boda', 'Ana & Luis', 'ana-y-luis', '2027-05-15 18:00:00', 'Jardín Las Palmas');