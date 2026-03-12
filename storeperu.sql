CREATE DATABASE dbstoreperu;
USE dbstoreperu;
CREATE TABLE marcas(
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(30) NOT NULL
) ENGINE = InnoDB;

CREATE TABLE productos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_marca INT NOT NULL, -- Agregamos el tipo de dato y NOT NULL
    descripcion VARCHAR(100) NOT NULL,
    precio DECIMAL(7,2) NOT NULL COMMENT '99,999.99', -- Nota: DECIMAL(7,2) permite hasta 99999.99
    stock INT NOT NULL,
    garantia TINYINT,
    CONSTRAINT fk_marca_producto FOREIGN KEY (id_marca) REFERENCES marcas(id)
) ENGINE = InnoDB;

INSERT INTO marcas (marca) VALUES
('Samsung'),
('Apple'),
('Xiaomi'),
('Honor ');

INSERT INTO productos (id_marca, descripcion, precio, stock, garantia) VALUES 
(1, 'Samsung Galaxy S24 Ultra 256GB Titanium', 4899.00, 15, 12),
(2, 'iPhone 15 Pro Max 256GB Natural Titanium', 5299.50, 10, 12),
(3, 'Xiaomi Redmi Note 13 Pro+ 512GB', 1850.00, 25, 6),
(1, 'Samsung Galaxy A55 5G 128GB', 1450.00, 40, 12);

SELECT * FROM marcas;
SELECT * FROM productos;