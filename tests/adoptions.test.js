import app from '../src/app.js';
import request from "supertest";

describe('/adoptions', () => {
    describe('GET / listar todas las adopciones', ()=> {
        test('Debería devolver status 200 y un array de adopciones', async () => {
            const response = await request(app).get('/adoptions');

            expect(response.statusCode).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
            expect(response.body.length).toBe(1);
        })
    });

    describe('GET /:id encontrar una adopcion por su id', () => {
        test('Debería devolver un producto existente', async () => {
            const response = await request(app).get('/adoptions/1');

            expect(response.statusCode).toBe(200);
            expect(response.body.id).toBe(1);
            expect(response.body.status).toBe('adopted');
        });

        test('Deberái devolver un error 404', async () => {
            const response = await request(app).get('/adoptions/7');
            expect(response.statusCode).toBe(404);
        });
    })

    describe('POST / insertar una adopción', ()=> {
        test('Debería insertar una adopción correctamente', async () => {

            const response = await request(app)
                .post('/adoptions')
                .send({petId: 123, userId: 456});

            expect(response.statusCode).toBe(201);
            expect(response.body.status).toBe("pending");
        })
    });

    describe('POST / llamar si valores', ()=> {
        test('Debería devolver 400, petid y userid son obligatorios ', async () => {

            const response = await request(app)
                .post('/adoptions')
                .send({});

            expect(response.statusCode).toBe(400);
        })
    });

        describe('POST / llamar con cadenas', ()=> {
        test('Debería devolver 400, petid y userid deben ser enteros ', async () => {

            const response = await request(app)
                .post('/adoptions')
                .send({petId: "123", userId: "456"});

            expect(response.statusCode).toBe(400);
        })
    });
})
