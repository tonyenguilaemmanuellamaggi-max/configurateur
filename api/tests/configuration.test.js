const request = require('supertest');
const app = require('../src/app');

describe('Configurations API', () => {
  let configId;

  it('should create a configuration', async () => {
    const res = await request(app)
      .post('/api/configurations')
      .send({
        name: 'Gaming PC',
        components: ['CPU', 'GPU', 'RAM'],
        totalPrice: 1200
      });

    configId = res.body._id;
    expect(res.statusCode).toBe(201);
  });

  it('should get configurations', async () => {
    const res = await request(app).get('/api/configurations');
    expect(res.statusCode).toBe(200);
  });

  it('should delete configuration', async () => {
    const res = await request(app)
      .delete(`/api/configurations/${configId}`);

    expect(res.statusCode).toBe(200);
  });
});
