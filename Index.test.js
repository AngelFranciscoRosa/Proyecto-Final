const request = require('supertest');
const app = require('./Index');

describe('Pruebas de la aplicación Hola Mundo', () => {
  it('GET / debe responder con código 200 y el mensaje Hola Mundo', async () => {
    const respuesta = await request(app).get('/');
    
    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body).toHaveProperty('mensaje');
    expect(respuesta.body.mensaje).toContain('Hola Mundo');
  });
});