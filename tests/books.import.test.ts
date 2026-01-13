import request from 'supertest';
import app from '../src/app';
import path from 'path';

describe('POST /books/import', () => {

  it('should import valid books and return errors for invalid rows', async () => {
    console.log('Starting CSV import test',path.join(__dirname, 'books.csv'));
    const res = await request(app)
      .post('/books/import')
      .attach('file', path.join(__dirname, 'books.csv'));
    console.log('Response from /books/import:', res.body);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('data');
    expect(res.body).toHaveProperty('message');
  });

});
