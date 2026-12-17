import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { call, unique } from '../support/app';

interface ContactReply {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

describe('contactMessages', () => {
  test('creates a contact message with valid input', async () => {
    const email = unique('user') + '@example.com';
    const reply = await call<ContactReply>('POST', '/api/contact-messages', {
      name: 'Jane Doe',
      email,
      subject: 'Hello',
      message: 'Just saying hi!',
    });
    assert.equal(reply.status, 201);
    assert.equal(reply.body.name, 'Jane Doe');
    assert.equal(reply.body.email, email.toLowerCase());
    assert.equal(reply.body.subject, 'Hello');
    assert.equal(reply.body.message, 'Just saying hi!');
    assert.ok(reply.body._id);
  });

  test('rejects when name is missing', async () => {
    const reply = await call<{ error: string }>('POST', '/api/contact-messages', {
      email: unique('u') + '@example.com',
      subject: 'Hi',
      message: 'body',
    });
    assert.equal(reply.status, 400);
    assert.match(reply.body.error, /name/i);
  });

  test('rejects when email is invalid', async () => {
    const reply = await call<{ error: string }>('POST', '/api/contact-messages', {
      name: 'Jane',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'body',
    });
    assert.equal(reply.status, 400);
    assert.match(reply.body.error, /email/i);
  });

  test('rejects when subject is missing', async () => {
    const reply = await call<{ error: string }>('POST', '/api/contact-messages', {
      name: 'Jane',
      email: unique('u') + '@example.com',
      message: 'body',
    });
    assert.equal(reply.status, 400);
    assert.match(reply.body.error, /subject/i);
  });

  test('rejects when message is missing', async () => {
    const reply = await call<{ error: string }>('POST', '/api/contact-messages', {
      name: 'Jane',
      email: unique('u') + '@example.com',
      subject: 'Hi',
    });
    assert.equal(reply.status, 400);
    assert.match(reply.body.error, /message/i);
  });
});
