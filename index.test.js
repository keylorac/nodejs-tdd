const request = require('supertest');
const app = require('./index');

describe('API Tests - TDD Approach', () => {
  
  test('GET /health returns 200 and status OK', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('OK');
    expect(response.body.timestamp).toBeDefined();
  });
  
  test('POST /evaluate approves score >= 700', async () => {
    const response = await request(app)
      .post('/evaluate')
      .send({ score: 750 });
    
    expect(response.statusCode).toBe(200);
    expect(response.body.decision).toBe('approved');
    expect(response.body.score).toBe(750);
  });
  
  test('POST /evaluate declines score < 700', async () => {
    const response = await request(app)
      .post('/evaluate')
      .send({ score: 650 });
    
    expect(response.statusCode).toBe(200);
    expect(response.body.decision).toBe('declined');
  });
  
  test('POST /evaluate returns 400 if score is missing', async () => {
    const response = await request(app)
      .post('/evaluate')
      .send({});
    
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBeDefined();
  });
  
  test('POST /evaluate returns 400 if score is not a number', async () => {
    const response = await request(app)
      .post('/evaluate')
      .send({ score: 'invalid' });
    
    expect(response.statusCode).toBe(400);
  });
});
