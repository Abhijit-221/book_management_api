import request from 'supertest';
import app from '../src/app';

describe('Book Management API', () => {

  let bookId: string;

  //  GET /books (initially empty)
  it('GET /books should return empty array', async () => {
    const res = await request(app).get('/books');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body.data).toEqual([]);
    expect(res.body).toHaveProperty('message');
  });

  //  POST /books
  it('POST /books should create a book', async () => {
    const res = await request(app)
      .post('/books')
      .send({
        title: 'Clean Code',
        author: 'Robert Martin',
        publishedYear: 2008
      });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe(201);
    expect(res.body).toHaveProperty('data');
    expect(res.body.message).toBe('Book created successfully');

    bookId = res.body.data.id;
  });

  // GET /books/:id
  it('GET /books/:id should return book details', async () => {
    console.log('Fetching book with ID:', bookId);
    const res = await request(app).get(`/books/${bookId}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body.message).toBe('Book fetched successfully');


  });

  // PUT /books/:id
  it('PUT /books/:id should update book', async () => {
    const res = await request(app)
      .put(`/books/${bookId}`)
      .send({
        title: 'Clean Code (Updated)'
      });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body.message).toBe('Book updated successfully');
  });

  //  DELETE /books/:id
  it('DELETE /books/:id should delete book', async () => {
    const res = await request(app).delete(`/books/${bookId}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body.message).toBe('Book deleted successfully');
  });

  //  GET /books/:id (after delete)
  it('GET /books/:id should return 404', async () => {
    const res = await request(app).get(`/books/${bookId}`);

    expect(res.status).toBe(404);
    expect(res.body.status).toBe(404);
    expect(res.body).toHaveProperty('error');
    expect(res.body.message).toBe('Not found');
  });

});
