const db = require('../config/conexion');

//Obtener todos los usuarios
exports.getUsers = function (req, res) {
    const sql = 'SELECT * FROM usuarios';
    db.query(sql, function (error, resultados) {
        if (error) {
            res.status(500).json({ mensaje: error.message });
        } else {
            res.json(resultados);
        }
    });
};

//Obtener un solo usuario por id
exports.getUserById = function (req, res) {
    const idUsuario = req.params.id;
    const sql = 'SELECT * FROM usuarios WHERE id = ?';
    db.query(sql, [idUsuario], function (error, resultados) {
        if (error) {
            res.status(500).json({ mensaje: error.message });
        } else {
            res.json(resultados[0]);
        }
    });
};

//Guardar un nuevo usuario
exports.createUser = function (req, res) {
    const nombre = req.body.name;
    const apellido = req.body.lastname;
    const usuario = req.body.username;
    const clave = req.body.password;
    const correo = req.body.email;
    const estado = req.body.estado;

    const sql = 'INSERT INTO usuarios (name, lastname, username, password, email, estado) VALUES (?, ?, ?, ?, ?, ?)';
    const valores = [nombre, apellido, usuario, clave, correo, estado];

    db.query(sql, valores, function (error, resultados) {
        if (error) {
            res.status(500).json({ mensaje: error.message });
        } else {
            res.json({ mensaje: 'Usuario creado', nuevoId: resultados.insertId });
        }
    });
};

//Para editar un usuario
exports.updateUser = function (req, res) {
    const idUsuario = req.params.id;
    const nombre = req.body.name;
    const apellido = req.body.lastname;
    const usuario = req.body.username;
    const clave = req.body.password;
    const correo = req.body.email;
    const estado = req.body.estado;

    const sql = 'UPDATE usuarios SET name = ?, lastname = ?, username = ?, password = ?, email = ?, estado = ? WHERE id = ?';
    const valores = [nombre, apellido, usuario, clave, correo, estado, idUsuario];

    db.query(sql, valores, function (error, resultados) {
        if (error) {
            res.status(500).json({ mensaje: error.message });
        } else {
            res.json({ mensaje: 'Usuario actualizado' });
        }
    });
};

//Eliminar un usuario
exports.deleteUser = function (req, res) {
    const idUsuario = req.params.id;
    const sql = 'DELETE FROM usuarios WHERE id = ?';

    db.query(sql, [idUsuario], function (error, resultados) {
        if (error) {
            res.status(500).json({ mensaje: error.message });
        } else {
            res.json({ mensaje: 'Usuario eliminado' });
        }
    });
};
