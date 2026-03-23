import test from 'node:test';
import assert from 'node:assert/strict';

import { createApp } from '../apps/api/src/server.js';
import { resetStore } from '../packages/rag-core/src/store.js';

async function startTestServer() {
  const app = createApp();
  await new Promise((resolve) => app.listen(0, resolve));
  const address = app.address();
  return {
    app,
    baseUrl: `http://127.0.0.1:${address.port}`
  };
}

test('chat session endpoint creates and returns a session', async (t) => {
  resetStore();
  const { app, baseUrl } = await startTestServer();
  t.after(() => app.close());

  const response = await fetch(`${baseUrl}/api/v1/chat/sessions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ source_page_url: 'https://thanhphuc.example/san-pham' })
  });
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.match(payload.session_id, /^sess_/);
  assert.match(payload.conversation_id, /^conv_/);
});

test('message endpoint persists conversation messages and returns structured reply', async (t) => {
  resetStore();
  const { app, baseUrl } = await startTestServer();
  t.after(() => app.close());

  const sessionResponse = await fetch(`${baseUrl}/api/v1/chat/sessions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ source_page_url: 'https://thanhphuc.example/san-pham' })
  });
  const session = await sessionResponse.json();

  const response = await fetch(`${baseUrl}/api/v1/chat/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      session_id: session.session_id,
      message: 'Tôi muốn đầu tư dây chuyền gạch không nung quy mô vừa'
    })
  });
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.intent, 'product_recommendation');
  assert.match(payload.answer, /TP66/);

  const sessionLookup = await fetch(`${baseUrl}/api/v1/chat/sessions/${session.session_id}`);
  const conversation = await sessionLookup.json();
  assert.equal(conversation.messages.length, 2);
  assert.equal(conversation.messages[0].role, 'user');
  assert.equal(conversation.messages[1].role, 'assistant');
});

test('lead endpoint stores a lead for an existing session', async (t) => {
  resetStore();
  const { app, baseUrl } = await startTestServer();
  t.after(() => app.close());

  const sessionResponse = await fetch(`${baseUrl}/api/v1/chat/sessions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ source_page_url: 'https://thanhphuc.example/contact' })
  });
  const session = await sessionResponse.json();

  const response = await fetch(`${baseUrl}/api/v1/leads`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      session_id: session.session_id,
      name: 'Nguyễn Văn A',
      phone: '0912345678',
      interest_category: 'gạch không nung',
      note: 'Cần tư vấn dây chuyền quy mô vừa'
    })
  });
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.match(payload.lead_id, /^lead_/);
  assert.equal(payload.status, 'new');
});
