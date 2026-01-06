const request = require('supertest');
const app = require('../src/app');

describe('Prices API', () => {
  let priceId;

  it('should create a price', async () => {
    const res = await request(app)
      .post('/api/prices')
      .send({
        component: 'CPU',
        partner: 'Amazon',
        price: 299.99
      });

    priceId = res.body._id;
    expect(res.statusCode).toBe(201);
  });

  it('should get all prices', async () => {
    const res = await request(app).get('/api/prices');
    expect(res.statusCode).toBe(200);
  });
});
