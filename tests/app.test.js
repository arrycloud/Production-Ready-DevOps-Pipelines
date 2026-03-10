const request = require('supertest');
const app = require('../src/app');

describe('App Endpoints', () => {
  test('GET /health should return 200 and status UP', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('UP');
  });

  test('GET /status should return 200 and uptime', async () => {
    const response = await request(app).get('/status');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('uptime');
  });

  test('POST /process should return 200 and processed data', async () => {
    const response = await request(app)
      .post('/process')
      .send({ data: 'test-data' });
    expect(response.statusCode).toBe(200);
    expect(response.body.processed).toBe(true);
    expect(response.body.received).toBe('test-data');
  });

  test('POST /process should return 400 if data is missing', async () => {
    const response = await request(app)
      .post('/process')
      .send({});
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('Data is required');
  });
});
