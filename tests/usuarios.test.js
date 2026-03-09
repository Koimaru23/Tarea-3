const request = require('supertest');
const app = require('../server');
const db = require('../config/conexion');

jest.mock('../config/conexion', function () {
    return { query: jest.fn() };
});

describe('Pruebas Unitarias', function () {

    //Simular la base de datos
    beforeEach(function () {
        jest.clearAllMocks();
    });

    test('Obtener usuarios', function (done) {

        //Datos para simular
        db.query.mockImplementation(function (consulta, responder) {
            responder(null, [{ id: 1, name: 'Pedro' }]);
        });

        //Esto es para la peticion
        request(app)
            .get('/users')
            .expect(200)
            .end(function (error, repuestaWeb) {

                //Revisar resultados
                expect(repuestaWeb.body[0].name).toBe('Pedro');
                done();
            });
    });

    test('Crear usuario', function (done) {

        //Simular creacion con id
        db.query.mockImplementation(function (consulta, datos, responder) {
            responder(null, { insertId: 3 });
        });

        //Hacer peticion
        request(app)
            .post('/users')
            .send({ name: 'Luisa', lastname: 'Juarez' })
            .expect(200)
            .end(function (error, repuestaWeb) {

                //Revisar id
                expect(repuestaWeb.body.nuevoId).toBe(3);
                done();
            });
    });

    test('Eliminar usuario', function (done) {

        //Simular exito al borrar
        db.query.mockImplementation(function (consulta, id, responder) {
            responder(null, {});
        });

        //Peticion DELETE
        request(app)
            .delete('/users/1')
            .expect(200)
            .end(function (error, repuestaWeb) {

                //Revisar mensaje
                expect(repuestaWeb.body.mensaje).toBe('Usuario eliminado');
                done();
            });
    });

});
