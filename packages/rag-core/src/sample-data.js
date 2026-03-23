export const settings = {
  botName: 'Trợ lý Thanh Phúc',
  welcomeMessage: 'Xin chào, tôi có thể hỗ trợ tư vấn sản phẩm Thanh Phúc.',
  hotline: '0900 000 000',
  catalogUrl: 'https://thanhphuc.example/catalog.pdf'
};

export const categories = [
  {
    id: 'cat-block',
    name: 'Dây chuyền máy sản xuất gạch xây/gạch block',
    slug: 'day-chuyen-gach-block',
    description: 'Dây chuyền gạch không nung và gạch block cho quy mô đầu tư khác nhau.'
  },
  {
    id: 'cat-pegasus',
    name: 'Máy gạch Pegasus',
    slug: 'may-gach-pegasus',
    description: 'Dòng máy terrazzo và gạch lát vỉa hè phục vụ nội thất, ngoại thất.'
  },
  {
    id: 'cat-accessories',
    name: 'Khuôn & thiết bị phụ trợ',
    slug: 'khuon-thiet-bi-phu-tro',
    description: 'Khuôn, máy mài, hồi khay và thiết bị hỗ trợ vận hành.'
  },
  {
    id: 'cat-stacking',
    name: 'Dây chuyền bốc xếp gạch tự động',
    slug: 'day-chuyen-boc-xep-tu-dong',
    description: 'Giải pháp xếp dỡ và hồi khay tự động cho nhà máy gạch.'
  }
];

export const products = [
  {
    id: 'prod-tp66',
    categoryId: 'cat-block',
    name: 'TP66',
    slug: 'tp66',
    summary: 'Dây chuyền gạch block tự động phù hợp đầu tư quy mô vừa.',
    useCases: ['gạch không nung', 'gạch block', 'gạch xây'],
    automationLevel: 'full_auto',
    pricingMode: 'hidden_price',
    url: 'https://thanhphuc.example/products/tp66',
    recommendationTags: ['quy mô vừa', 'tự động hoàn toàn'],
    specs: [
      { label: 'Công suất điện', value: '84', unit: 'kW' },
      { label: 'Tự động hóa', value: 'Toàn phần' },
      { label: 'Ứng dụng', value: 'Gạch block, gạch xây' }
    ]
  },
  {
    id: 'prod-tp88',
    categoryId: 'cat-block',
    name: 'TP88',
    slug: 'tp88',
    summary: 'Dây chuyền gạch block công suất cao cho nhu cầu sản lượng lớn.',
    useCases: ['gạch không nung', 'gạch block'],
    automationLevel: 'full_auto',
    pricingMode: 'price_range',
    priceRangeText: 'Khoảng giá tùy cấu hình, vui lòng liên hệ để nhận báo giá chi tiết.',
    url: 'https://thanhphuc.example/products/tp88',
    recommendationTags: ['quy mô lớn', 'sản lượng cao'],
    specs: [
      { label: 'Tự động hóa', value: 'Toàn phần' },
      { label: 'Phù hợp', value: 'Nhà máy quy mô lớn' },
      { label: 'Ứng dụng', value: 'Gạch block' }
    ]
  },
  {
    id: 'prod-pegasus-t6',
    categoryId: 'cat-pegasus',
    name: 'Pegasus T6',
    slug: 'pegasus-t6',
    summary: 'Máy gạch terrazzo cho nhu cầu gạch lát vỉa hè và ngoại thất.',
    useCases: ['terrazzo', 'gạch lát vỉa hè', 'ngoại thất'],
    automationLevel: 'semi_auto',
    pricingMode: 'hidden_price',
    url: 'https://thanhphuc.example/products/pegasus-t6',
    recommendationTags: ['terrazzo', 'vỉa hè'],
    specs: [
      { label: 'Nhóm sản phẩm', value: 'Gạch terrazzo' },
      { label: 'Tự động hóa', value: 'Bán tự động' },
      { label: 'Ứng dụng', value: 'Vỉa hè, sân vườn' }
    ]
  },
  {
    id: 'prod-grinder-9',
    categoryId: 'cat-accessories',
    name: 'Máy mài gạch Terrazzo 9 đầu',
    slug: 'may-mai-gach-terrazzo-9-dau',
    summary: 'Thiết bị mài hoàn thiện bề mặt gạch terrazzo.',
    useCases: ['máy mài', 'terrazzo', 'phụ trợ'],
    automationLevel: 'auto',
    pricingMode: 'hidden_price',
    url: 'https://thanhphuc.example/products/may-mai-gach-terrazzo-9-dau',
    recommendationTags: ['phụ trợ', 'mài hoàn thiện'],
    specs: [
      { label: 'Loại', value: 'Thiết bị phụ trợ' },
      { label: 'Ứng dụng', value: 'Mài gạch terrazzo' }
    ]
  },
  {
    id: 'prod-stacker',
    categoryId: 'cat-stacking',
    name: 'Hệ thống hồi khay bốc xếp gạch tự động',
    slug: 'he-thong-hoi-khay-boc-xep-gach-tu-dong',
    summary: 'Giải pháp bốc xếp và hồi khay tự động cho dây chuyền gạch.',
    useCases: ['hồi khay', 'bốc xếp', 'tự động'],
    automationLevel: 'full_auto',
    pricingMode: 'hidden_price',
    url: 'https://thanhphuc.example/products/he-thong-hoi-khay-boc-xep-gach-tu-dong',
    recommendationTags: ['bốc xếp', 'phụ trợ', 'tự động'],
    specs: [
      { label: 'Loại', value: 'Dây chuyền bốc xếp' },
      { label: 'Tự động hóa', value: 'Toàn phần' }
    ]
  }
];

export const faqs = [
  {
    id: 'faq-support',
    question: 'Bên mình có hỗ trợ chuyển giao công nghệ không?',
    answer: 'Thanh Phúc có nội dung đã duyệt về hỗ trợ tư vấn công nghệ, hướng dẫn vận hành và đồng hành sau bán hàng. Nếu anh/chị cần tư vấn theo dây chuyền cụ thể, tôi có thể ghi nhận nhu cầu để bộ phận kinh doanh liên hệ.',
    tags: ['chuyển giao công nghệ', 'hỗ trợ', 'sau bán hàng'],
    sourceId: 'faq-support'
  },
  {
    id: 'faq-catalog',
    question: 'Làm sao để nhận catalog?',
    answer: 'Tôi có thể gửi đường dẫn catalog hoặc hỗ trợ anh/chị để lại thông tin tư vấn.',
    tags: ['catalog', 'tài liệu'],
    sourceId: 'faq-catalog'
  }
];

export const sourceDocuments = {
  'prod-tp66': { title: 'Máy ép gạch không nung TP66', url: 'https://thanhphuc.example/products/tp66' },
  'prod-tp88': { title: 'Máy ép gạch không nung TP88', url: 'https://thanhphuc.example/products/tp88' },
  'prod-pegasus-t6': { title: 'Pegasus T6', url: 'https://thanhphuc.example/products/pegasus-t6' },
  'prod-grinder-9': { title: 'Máy mài gạch Terrazzo 9 đầu', url: 'https://thanhphuc.example/products/may-mai-gach-terrazzo-9-dau' },
  'prod-stacker': { title: 'Hệ thống hồi khay bốc xếp gạch tự động', url: 'https://thanhphuc.example/products/he-thong-hoi-khay-boc-xep-gach-tu-dong' },
  'faq-support': { title: 'FAQ hỗ trợ công nghệ', url: 'https://thanhphuc.example/faq/support' },
  'faq-catalog': { title: 'FAQ catalog', url: 'https://thanhphuc.example/faq/catalog' }
};
