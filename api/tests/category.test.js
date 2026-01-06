const request = require('supertest');
const app = require('../src/app');
const Category = require('../src/models/Category');

describe('Category API', () => {
  it('should get all categories', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});