const request = require('supertest');
const app = require('../src/app');

describe('Users API', () => {
  let token;

  it('should register a user', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        email: 'test@test.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(201);
  });

  it('should login a user', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({
        email: 'test@test.com',
        password: 'password123'
      });

    token = res.body.token;
    expect(token).toBeDefined();
  });

  it('should get user profile', async () => {
    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });
});
