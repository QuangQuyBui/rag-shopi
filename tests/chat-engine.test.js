import test from 'node:test';
import assert from 'node:assert/strict';

import { createSession, handleMessage } from '../packages/rag-core/src/chat-engine.js';

test('creates a chat session with welcome message', () => {
  const session = createSession('https://thanhphuc.example');
  assert.match(session.session_id, /^sess_/);
  assert.match(session.conversation_id, /^conv_/);
  assert.equal(typeof session.welcome_message, 'string');
});

test('recommends block production line products for non-fired brick demand', () => {
  const response = handleMessage('Tôi muốn đầu tư dây chuyền gạch không nung quy mô vừa');
  assert.equal(response.intent, 'product_recommendation');
  assert.equal(response.needs_clarification, false);
  assert.match(response.answer, /TP66/);
  assert.equal(response.confidence, 'high');
  assert.ok(response.citations.length >= 1);
});

test('does not invent hidden pricing', () => {
  const response = handleMessage('Giá TP66 bao nhiêu?');
  assert.equal(response.intent, 'price_inquiry');
  assert.match(response.answer, /chưa công khai giá cố định/);
  assert.equal(response.confidence, 'medium');
});

test('supports comparison between two known models', () => {
  const response = handleMessage('So sánh TP66 và TP88');
  assert.equal(response.intent, 'product_compare');
  assert.equal(response.needs_clarification, false);
  assert.match(response.answer, /TP66/);
  assert.match(response.answer, /TP88/);
  assert.equal(response.citations.length, 2);
});

test('answers support and technology transfer from approved faq', () => {
  const response = handleMessage('Bên mình có hỗ trợ chuyển giao công nghệ không?');
  assert.equal(response.intent, 'support_service');
  assert.match(response.answer, /hỗ trợ tư vấn công nghệ/);
  assert.equal(response.confidence, 'high');
});

test('falls back safely for out-of-domain questions', () => {
  const response = handleMessage('Hôm nay giá vàng bao nhiêu?');
  assert.equal(response.intent, 'fallback_unknown');
  assert.match(response.answer, /chưa có đủ thông tin đã xác minh/);
  assert.equal(response.confidence, 'low');
});
