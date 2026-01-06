const request = require('supertest');
const app = require('../src/app');

describe('Partners API', () => {
  let partnerId;

  it('should create a partner', async () => {
    const res = await request(app)
      .post('/api/partners')
      .send({
        name: 'Amazon',
        url: 'https://amazon.fr'
      });

    partnerId = res.body._id;
    expect(res.statusCode).toBe(201);
  });

  it('should get all partners', async () => {
    const res = await request(app).get('/api/partners');
    expect(res.statusCode).toBe(200);
  });

  it('should delete a partner', async () => {
    const res = await request(app)
      .delete(`/api/partners/${partnerId}`);

    expect(res.statusCode).toBe(200);
  });
});
