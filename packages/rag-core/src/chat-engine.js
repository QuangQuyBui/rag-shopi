import { categories, faqs, products, settings, sourceDocuments } from './sample-data.js';

export const SUPPORTED_INTENTS = [
  'product_info',
  'product_recommendation',
  'product_compare',
  'product_specs',
  'price_inquiry',
  'catalog_request',
  'company_info',
  'support_service',
  'contact_request',
  'out_of_scope',
  'fallback_unknown'
];

const categoryRules = [
  { keywords: ['gạch không nung', 'gạch block', 'gạch xây'], categoryId: 'cat-block' },
  { keywords: ['terrazzo', 'gạch lát vỉa hè', 'nội thất', 'ngoại thất', 'pegasus'], categoryId: 'cat-pegasus' },
  { keywords: ['khuôn', 'máy mài', 'hồi khay', 'bốc xếp', 'phụ trợ'], categoryId: 'cat-accessories' },
  { keywords: ['bốc xếp tự động', 'xếp gạch tự động'], categoryId: 'cat-stacking' }
];

function normalize(text) {
  return text.toLowerCase().trim();
}

function findFaq(message) {
  const normalized = normalize(message);
  return faqs.find((faq) => faq.tags.some((tag) => normalized.includes(tag)) || normalized.includes(normalize(faq.question)));
}

function detectCategory(message) {
  const normalized = normalize(message);
  for (const rule of categoryRules) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      return categories.find((category) => category.id === rule.categoryId);
    }
  }

  return null;
}

function detectIntent(message) {
  const normalized = normalize(message);

  if (/(so sánh|compare)/.test(normalized)) return 'product_compare';
  if (/(giá|bao nhiêu tiền|báo giá)/.test(normalized)) return 'price_inquiry';
  if (/(catalog|tài liệu|brochure)/.test(normalized)) return 'catalog_request';
  if (/(liên hệ|tư vấn|gọi lại|để lại số)/.test(normalized)) return 'contact_request';
  if (/(chuyển giao công nghệ|bảo hành|hỗ trợ|sau bán hàng)/.test(normalized)) return 'support_service';
  if (/(thanh phúc|công ty|năng lực|kinh nghiệm)/.test(normalized)) return 'company_info';
  if (detectCategory(message)) return 'product_recommendation';
  if (findFaq(message)) return 'product_info';

  return 'fallback_unknown';
}

function selectCtas(category, product) {
  const ctas = [];
  if (product) {
    ctas.push({ type: 'open_url', label: `Xem ${product.name}`, value: product.url });
  }
  if (category && !product) {
    ctas.push({ type: 'lead_form', label: `Nhận tư vấn ${category.name}`, value: 'lead_form' });
  }
  ctas.push({ type: 'catalog', label: 'Nhận catalog', value: settings.catalogUrl });
  ctas.push({ type: 'call', label: 'Gọi hotline', value: settings.hotline });
  return ctas;
}

function toCitation(sourceId) {
  const source = sourceDocuments[sourceId];
  return { source_id: sourceId, title: source.title, url: source.url };
}

function matchProducts(message, category) {
  const normalized = normalize(message);
  let result = products.filter((product) =>
    product.name.toLowerCase().includes(normalized) || normalized.includes(product.name.toLowerCase())
  );

  if (result.length === 0 && category) {
    result = products.filter((product) => product.categoryId === category.id);
  }

  if (result.length === 0) {
    result = products.filter((product) => product.useCases.some((useCase) => normalized.includes(useCase)));
  }

  return result;
}

function clarificationResponse() {
  return {
    intent: 'product_recommendation',
    needs_clarification: true,
    answer: 'Anh/chị đang quan tâm nhóm sản phẩm nào, đầu tư trọn dây chuyền hay cần bổ sung thiết bị phụ trợ, và mong muốn mức độ tự động hóa ra sao?',
    citations: [],
    ctas: [{ type: 'catalog', label: 'Xem catalog', value: settings.catalogUrl }],
    suggested_questions: [
      'Tôi cần dây chuyền gạch không nung quy mô vừa',
      'Tôi muốn máy terrazzo cho gạch lát vỉa hè',
      'Tôi cần hệ thống bốc xếp tự động'
    ],
    confidence: 'low'
  };
}

function recommendForCategory(category, message) {
  const candidates = matchProducts(message, category).slice(0, 3);
  if (candidates.length === 0) {
    return {
      intent: 'product_recommendation',
      needs_clarification: false,
      answer: `Tôi xác định được anh/chị đang quan tâm nhóm ${category.name}, nhưng hiện chưa có đủ dữ liệu sản phẩm cụ thể để đề xuất model chính xác. Tôi có thể hỗ trợ nhận catalog hoặc ghi nhận nhu cầu để tư vấn chi tiết.`,
      citations: [],
      ctas: selectCtas(category),
      suggested_questions: ['Nhận catalog', 'Để lại số điện thoại để tư vấn'],
      confidence: 'medium'
    };
  }

  const chosen = candidates[0];
  const answer = `Với nhu cầu này, anh/chị có thể tham khảo ${chosen.name}. ${chosen.summary} ${candidates.length > 1 ? `Ngoài ra, ${candidates.slice(1).map((item) => item.name).join(', ')} cũng là các lựa chọn liên quan.` : ''}`.trim();

  return {
    intent: 'product_recommendation',
    needs_clarification: false,
    answer,
    citations: candidates.map((product) => toCitation(product.id)),
    ctas: selectCtas(category, chosen),
    suggested_questions: [`So sánh ${chosen.name} với model khác`, `Giá ${chosen.name} bao nhiêu?`],
    confidence: candidates.length > 0 ? 'high' : 'medium'
  };
}

function compareProducts(message) {
  const normalized = normalize(message);
  const matched = products.filter((product) => normalized.includes(product.name.toLowerCase()));
  if (matched.length < 2) {
    return {
      intent: 'product_compare',
      needs_clarification: true,
      answer: 'Anh/chị vui lòng nêu rõ ít nhất 2 model cần so sánh, ví dụ TP66 và TP88.',
      citations: [],
      ctas: [{ type: 'catalog', label: 'Xem catalog', value: settings.catalogUrl }],
      suggested_questions: ['So sánh TP66 và TP88', 'So sánh Pegasus T6 và TP66'],
      confidence: 'low'
    };
  }

  const [first, second] = matched;
  return {
    intent: 'product_compare',
    needs_clarification: false,
    answer: `${first.name} phù hợp hơn cho ${first.recommendationTags.join(', ')}, trong khi ${second.name} phù hợp hơn cho ${second.recommendationTags.join(', ')}. Cả hai đều thuộc nhóm ${categories.find((category) => category.id === first.categoryId)?.name ?? 'sản phẩm Thanh Phúc'}, nhưng khác nhau về mức đầu tư và quy mô ứng dụng.`,
    citations: matched.slice(0, 2).map((product) => toCitation(product.id)),
    ctas: selectCtas(categories.find((category) => category.id === first.categoryId), first),
    suggested_questions: [`Giá ${first.name} bao nhiêu?`, `Nhận catalog ${second.name}`],
    confidence: 'high'
  };
}

function answerPrice(message) {
  const normalized = normalize(message);
  const matchedProduct = products.find((product) => normalized.includes(product.name.toLowerCase()));
  if (!matchedProduct) {
    if (/(vàng|usd|bitcoin|chứng khoán|ngoại tệ)/.test(normalized)) {
      return fallback();
    }

    return {
      intent: 'price_inquiry',
      needs_clarification: true,
      answer: 'Anh/chị vui lòng cho biết model cần hỏi giá để tôi kiểm tra chính sách giá đã cấu hình.',
      citations: [],
      ctas: [{ type: 'lead_form', label: 'Nhận báo giá', value: 'lead_form' }],
      suggested_questions: ['Giá TP66 bao nhiêu?', 'Giá TP88 bao nhiêu?'],
      confidence: 'low'
    };
  }

  let answer;
  if (matchedProduct.pricingMode === 'exact_price') {
    answer = `Giá cấu hình hiện tại của ${matchedProduct.name} là ${matchedProduct.exactPrice} ${matchedProduct.currency}.`;
  } else if (matchedProduct.pricingMode === 'price_range') {
    answer = `${matchedProduct.name} hiện đang áp dụng chế độ khoảng giá đã cấu hình: ${matchedProduct.priceRangeText}`;
  } else {
    answer = `${matchedProduct.name} hiện chưa công khai giá cố định. Giá phụ thuộc cấu hình dây chuyền và nhu cầu đầu tư, nên tôi chưa thể cung cấp con số chính xác nếu chưa có báo giá đã duyệt.`;
  }

  return {
    intent: 'price_inquiry',
    needs_clarification: false,
    answer,
    citations: [toCitation(matchedProduct.id)],
    ctas: [{ type: 'lead_form', label: 'Yêu cầu tư vấn giá', value: 'lead_form' }, { type: 'call', label: 'Gọi hotline', value: settings.hotline }],
    suggested_questions: ['Nhận catalog', `Xem ${matchedProduct.name}`],
    confidence: matchedProduct.pricingMode === 'hidden_price' ? 'medium' : 'high'
  };
}

function answerCatalog() {
  return {
    intent: 'catalog_request',
    needs_clarification: false,
    answer: 'Tôi có thể hỗ trợ anh/chị xem catalog mới nhất đã cấu hình cho chatbot.',
    citations: [toCitation('faq-catalog')],
    ctas: [{ type: 'catalog', label: 'Mở catalog', value: settings.catalogUrl }],
    suggested_questions: ['Tư vấn dây chuyền gạch không nung', 'Liên hệ tư vấn'],
    confidence: 'high'
  };
}

function answerSupport(message) {
  const faq = findFaq(message) ?? faqs[0];
  return {
    intent: faq.tags.includes('hỗ trợ') ? 'support_service' : 'company_info',
    needs_clarification: false,
    answer: faq.answer,
    citations: [toCitation(faq.sourceId)],
    ctas: [{ type: 'lead_form', label: 'Nhận tư vấn', value: 'lead_form' }, { type: 'call', label: 'Gọi hotline', value: settings.hotline }],
    suggested_questions: ['Tôi cần tư vấn dây chuyền phù hợp', 'Nhận catalog'],
    confidence: 'high'
  };
}

function fallback() {
  return {
    intent: 'fallback_unknown',
    needs_clarification: false,
    answer: 'Hiện tôi chưa có đủ thông tin đã xác minh để trả lời chính xác câu hỏi này trong phạm vi nội dung Thanh Phúc. Anh/chị có thể xem catalog, truy cập trang sản phẩm, hoặc để lại thông tin để đội ngũ tư vấn hỗ trợ thêm.',
    citations: [],
    ctas: [{ type: 'catalog', label: 'Xem catalog', value: settings.catalogUrl }, { type: 'lead_form', label: 'Để lại thông tin', value: 'lead_form' }],
    suggested_questions: ['Tư vấn dây chuyền gạch không nung', 'Xem thiết bị phụ trợ'],
    confidence: 'low'
  };
}

export function createSession(sourcePageUrl = 'https://thanhphuc.example') {
  return {
    session_id: `sess_${Math.random().toString(36).slice(2, 10)}`,
    conversation_id: `conv_${Math.random().toString(36).slice(2, 10)}`,
    source_page_url: sourcePageUrl,
    welcome_message: settings.welcomeMessage
  };
}

export function handleMessage(message) {
  const intent = detectIntent(message);
  const category = detectCategory(message);

  if (intent === 'product_compare') return compareProducts(message);
  if (intent === 'price_inquiry') return answerPrice(message);
  if (intent === 'catalog_request') return answerCatalog();
  if (intent === 'support_service' || intent === 'company_info' || findFaq(message)) return answerSupport(message);
  if (intent === 'contact_request') {
    return {
      intent: 'contact_request',
      needs_clarification: false,
      answer: 'Anh/chị có thể để lại họ tên và số điện thoại, tôi sẽ chuyển nhu cầu cho bộ phận tư vấn của Thanh Phúc.',
      citations: [],
      ctas: [{ type: 'lead_form', label: 'Mở form tư vấn', value: 'lead_form' }, { type: 'call', label: 'Gọi hotline', value: settings.hotline }],
      suggested_questions: ['Tôi muốn nhận catalog', 'Tôi cần tư vấn dây chuyền gạch block'],
      confidence: 'high'
    };
  }
  if (intent === 'product_recommendation') {
    if (!category) return clarificationResponse();
    return recommendForCategory(category, message);
  }

  return fallback();
}
