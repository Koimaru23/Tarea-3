CREATE DATABASE IF NOT EXISTS pruebas_Unitarias;
USE pruebas_Unitarias;

DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name TEXT NOT NULL,        
    lastname TEXT NOT NULL,     
    username TEXT NOT NULL,     
    password TEXT NOT NULL,     
    email TEXT NOT NULL,       
    estado TEXT NOT NULL        
);

INSERT INTO usuarios (name, lastname, username, password, email, estado) 
VALUES 
('Pedro', 'Claudi', 'claudiew', '123', 'pedro@email.com', 'Activo'),
('Maria', 'Claudi', 'adar', '123', 'mari@email.com', 'Activo'),
('Luciana', 'Maria', 'mariaewe', '123', 'mari@email.com', 'Inactivo');

-- Para compribar los usuarios
SELECT * FROM usuarios;