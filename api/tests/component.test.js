const request = require('supertest');
const app = require('../src/app');
const Component = require('../src/models/Component');
const mongoose = require('mongoose');

describe('Component API', () => {
  let token;
  beforeAll(async () => {
    // Assume admin login for tests
    const res = await request(app).post('/api/users/login').send({ email: 'admin@example.com', password: 'password' });
    token = res.body.token;
  });

  it('should get all components', async () => {
    const res = await request(app).get('/api/components');
    expect(res.statusCode).toEqual(200);
  });

  it('should create component', async () => {
    const res = await request(app)
      .post('/api/components')
      .set('Authorization', `Bearer ${token}`)
      .send({ category: 'CPU', brand: 'Intel', title: 'i7' });
    expect(res.statusCode).toEqual(201);
  });
  // Add more tests for get, update, delete
});