import { describe, it, expect } from 'vitest';
import { POST } from './route';

describe('Chat API Route', () => {
  it('returns 400 if message is missing', async () => {
    const request = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({}),
    });
    
    const response = await POST(request);
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toBe('Message is required');
  });

  it('returns successful response with mocked AI context', async () => {
    const request = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ message: 'Hello' }),
    });
    
    const response = await POST(request);
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.role).toBe('assistant');
    expect(data.text).toContain('Hello');
  });

  it('returns 500 on json parse error', async () => {
    const request = new Request('http://localhost', {
      method: 'POST',
      body: 'invalid json',
    });
    
    const response = await POST(request);
    expect(response.status).toBe(500);
  });
});
