const mysql = require('mysql2');

//Conexion con la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'paam123',
    database: 'pruebas_Unitarias'
});

//Probar conexion
db.connect(function (error) {
    if (error) {
        console.log('Error al conectar a la BD:', error);
    } else {
        console.log('Conexion exitosa ');
    }
});

module.exports = db;
