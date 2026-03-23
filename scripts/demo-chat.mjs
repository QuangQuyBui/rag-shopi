import { createSession, handleMessage } from '../packages/rag-core/src/chat-engine.js';

const session = createSession('https://thanhphuc.example/san-pham');
console.log('Session:', session);

const prompts = [
  'Tôi muốn đầu tư dây chuyền gạch không nung quy mô vừa',
  'Giá TP66 bao nhiêu?',
  'So sánh TP66 và TP88',
  'Bên mình có hỗ trợ chuyển giao công nghệ không?'
];

for (const prompt of prompts) {
  console.log(`\n> ${prompt}`);
  console.log(handleMessage(prompt));
}
