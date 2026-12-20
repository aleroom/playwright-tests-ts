import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API тесты JSONPlaceholder', () => {

  test('GET /posts - получение списка постов', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(100);

    expect(body[0]).toHaveProperty('userId');
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('title');
    expect(body[0]).toHaveProperty('body');
  });


  test('GET /posts/1 - получение конкретного поста', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(typeof body.userId).toBe('number');
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
  });

  test('POST /posts - создание нового поста', async ({ request }) => {
    const newPost = {
      title: 'Тестовый заголовок',
      body: 'Текст тестового поста',
      userId: 1,
    };

    const response = await request.post(`${BASE_URL}/posts`, {
      data: newPost,
    });
    
    expect(response.status()).toBe(201);
    
    const body = await response.json();
    expect(body).toMatchObject(newPost);
    expect(body.id).toBe(101);
  });

});