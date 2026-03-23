import http from 'node:http';

import { createSession, handleMessage } from '../../../packages/rag-core/src/chat-engine.js';
import { appendMessage, createConversation, createLead, getConversation } from '../../../packages/rag-core/src/store.js';

function json(response, statusCode, payload) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function notFound(response) {
  json(response, 404, {
    error: 'not_found',
    message: 'Endpoint không tồn tại.'
  });
}

function badRequest(response, message) {
  json(response, 400, {
    error: 'bad_request',
    message
  });
}

export function createApp() {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');

    if (request.method === 'POST' && url.pathname === '/api/v1/chat/sessions') {
      const body = await readJson(request);
      if (!body.source_page_url) {
        return badRequest(response, 'source_page_url là bắt buộc.');
      }

      const session = createSession(body.source_page_url);
      const conversation = createConversation(
        body.source_page_url,
        session.session_id,
        session.conversation_id
      );

      return json(response, 200, {
        session_id: conversation.session_id,
        conversation_id: conversation.conversation_id,
        welcome_message: session.welcome_message
      });
    }

    if (request.method === 'GET' && url.pathname.startsWith('/api/v1/chat/sessions/')) {
      const sessionId = url.pathname.split('/').pop();
      const conversation = getConversation(sessionId);
      if (!conversation) {
        return notFound(response);
      }

      return json(response, 200, conversation);
    }

    if (request.method === 'POST' && url.pathname === '/api/v1/chat/messages') {
      const body = await readJson(request);
      if (!body.session_id || !body.message) {
        return badRequest(response, 'session_id và message là bắt buộc.');
      }

      const conversation = getConversation(body.session_id);
      if (!conversation) {
        return notFound(response);
      }

      appendMessage(body.session_id, 'user', { content: body.message });
      const reply = handleMessage(body.message);
      appendMessage(body.session_id, 'assistant', {
        content: reply.answer,
        intent: reply.intent,
        confidence: reply.confidence,
        citations: reply.citations,
        ctas: reply.ctas
      });

      return json(response, 200, {
        conversation_id: conversation.conversation_id,
        ...reply
      });
    }

    if (request.method === 'POST' && url.pathname === '/api/v1/leads') {
      const body = await readJson(request);
      if (!body.session_id || !body.name || !body.phone) {
        return badRequest(response, 'session_id, name và phone là bắt buộc.');
      }

      const conversation = getConversation(body.session_id);
      if (!conversation) {
        return notFound(response);
      }

      const lead = createLead(body);
      conversation.lead_id = lead.lead_id;

      return json(response, 200, {
        lead_id: lead.lead_id,
        status: lead.status,
        message: 'Cảm ơn anh/chị. Thông tin đã được ghi nhận.'
      });
    }

    return notFound(response);
  });
}

export function startServer(port = Number(process.env.PORT) || 3000) {
  const app = createApp();
  app.listen(port);
  return app;
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const port = Number(process.env.PORT) || 3000;
  startServer(port);
  console.log(`Thanh Phúc chatbot API listening on http://127.0.0.1:${port}`);
}
