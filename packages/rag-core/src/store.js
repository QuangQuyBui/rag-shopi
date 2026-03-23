const conversations = new Map();
const leads = [];

function generateId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createConversation(sourcePageUrl, sessionId = generateId('sess'), conversationId = generateId('conv')) {
  const conversation = {
    session_id: sessionId,
    conversation_id: conversationId,
    source_page_url: sourcePageUrl,
    messages: []
  };

  conversations.set(conversation.session_id, conversation);
  return conversation;
}

export function getConversation(sessionId) {
  return conversations.get(sessionId) ?? null;
}

export function appendMessage(sessionId, role, payload) {
  const conversation = getConversation(sessionId);
  if (!conversation) {
    return null;
  }

  const message = {
    id: generateId('msg'),
    role,
    created_at: new Date().toISOString(),
    ...payload
  };

  conversation.messages.push(message);
  return { conversation, message };
}

export function createLead(payload) {
  const lead = {
    lead_id: generateId('lead'),
    status: 'new',
    created_at: new Date().toISOString(),
    ...payload
  };

  leads.push(lead);
  return lead;
}

export function resetStore() {
  conversations.clear();
  leads.length = 0;
}
