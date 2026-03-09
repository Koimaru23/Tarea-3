const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

//Rutas
app.use('/users', userRoutes);

//Iniciar servidor
const PUERTO = 3000;

// Solo iniciamos el servidor si no estamos corriendo pruebas
if (require.main === module) {
    app.listen(PUERTO, function () {
        console.log('Servidor corriendo en http://localhost:' + PUERTO);
    });
}

// Exportar la App para que "Supertest" la pueda usar
module.exports = app;
