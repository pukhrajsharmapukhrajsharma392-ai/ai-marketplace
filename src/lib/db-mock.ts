// Database Mock Layer with LocalStorage persistence to enable 100% offline-first interactivity
import { Product, Category, BlogPost, Integration, CaseStudy, Order, Booking, Lead, SupportTicket, Review } from '@/types';

// Raw Initial Data
const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Lead Generation', slug: 'lead-generation', description: 'Find and qualify prospects automatically' },
  { id: 'cat-2', name: 'WhatsApp Automation', slug: 'whatsapp-automation', description: 'Connect with clients on their favorite messaging app' },
  { id: 'cat-3', name: 'Instagram Automation', slug: 'instagram-automation', description: 'Automate DMs, comments, and story replies' },
  { id: 'cat-4', name: 'CRM Automation', slug: 'crm-automation', description: 'Sync customer data seamlessly between tools' },
  { id: 'cat-5', name: 'Email Automation', slug: 'email-automation', description: 'Intelligent cold outreach and follow-ups' },
  { id: 'cat-6', name: 'Sales Automation', slug: 'sales-automation', description: 'Close more deals without manual effort' },
  { id: 'cat-7', name: 'AI Chatbots', slug: 'ai-chatbots', description: 'Advanced conversational agents for your site' },
  { id: 'cat-8', name: 'AI Voice Agents', slug: 'ai-voice-agents', description: 'Human-like voice assistants for calling' },
  { id: 'cat-9', name: 'Customer Support', slug: 'customer-support', description: 'Resolve queries 24/7 with zero human intervention' },
  { id: 'cat-10', name: 'Marketing Automation', slug: 'marketing-automation', description: 'Generate copy, schedules, and monitor campaigns' },
  { id: 'cat-11', name: 'HR Automation', slug: 'hr-automation', description: 'Streamline hiring, screen CVs, and onboard talent' }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'AI Sales Closer Agent',
    slug: 'ai-sales-closer',
    description: 'A fully autonomous sales agent that connects with leads, answers technical questions, overcomes objections, and books demo slots in your calendar. Includes direct HubSpot and Salesforce sync.',
    shortDescription: 'Qualify and close leads 24/7 on autopilot.',
    price: 14999,
    categoryId: 'cat-6',
    rating: 4.8,
    features: ['HubSpot & Salesforce sync', 'Custom voice & tone setting', 'Handles up to 50 objections', 'Automatic follow-ups'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'prod-2',
    title: 'WhatsApp Lead Nurturer Bot',
    slug: 'whatsapp-lead-nurturer',
    description: 'Send personalized drip campaigns, prompt replies, and automated support queries using official WhatsApp Cloud API. Features a visual dashboard to monitor click-throughs and response rates.',
    shortDescription: 'Official API powered conversational automation.',
    price: 9999,
    categoryId: 'cat-2',
    rating: 4.9,
    features: ['Official WhatsApp Cloud API', 'Drip campaign manager', 'Template message pre-approvals', 'Rich media messages'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'prod-3',
    title: 'Instagram DM & Story Automator',
    slug: 'instagram-dm-automator',
    description: 'Grow your social revenue instantly. Sends instant discounts, resources, or booking links when users comment specific keywords on your reels, posts, or stories.',
    shortDescription: 'Turn comments and DMs into high-paying clients.',
    price: 8499,
    categoryId: 'cat-3',
    rating: 4.7,
    features: ['Keyword trigger matching', 'Interactive story replies', 'Automated link delivery', 'Growth analytics dashboard'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'prod-4',
    title: 'Supersonic Lead Scraper & outreach',
    slug: 'supersonic-lead-scraper',
    description: 'Scrapes targeted leads from Google Maps, LinkedIn, and Apollo, enriches them with contact details, and launches an intelligent multi-channel cold email outreach sequence automatically.',
    shortDescription: 'Find and reach decision makers in seconds.',
    price: 12999,
    categoryId: 'cat-1',
    rating: 4.6,
    features: ['B2B database scraping', 'Email validity check', 'AI-customized introduction lines', 'Multi-inbox rotation system'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'prod-5',
    title: 'Omnichannel Customer Support Hub',
    slug: 'customer-support-hub',
    description: 'Deploy advanced RAG chatbots across Web, WhatsApp, Telegram, and Discord simultaneously. Learns from your documents, FAQs, and database, responding within 2 seconds with high accuracy.',
    shortDescription: 'AI customer support trained on your custom documentation.',
    price: 19999,
    categoryId: 'cat-9',
    rating: 4.95,
    features: ['Multi-channel deployment', 'PDF & website scraping for training', 'Human agent hand-off logic', 'Custom Web Chat widget styling'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'prod-6',
    title: 'AI Voice Calling Scheduler',
    slug: 'ai-voice-calling-scheduler',
    description: 'Ultra-realistic voice assistant that makes outbound dials or answers inbound phone calls. Qualifies prospects, collects answers, and schedule dates straight into Calendly. Low latency.',
    shortDescription: 'Outbound and inbound phone automation.',
    price: 29999,
    categoryId: 'cat-8',
    rating: 4.9,
    features: ['Latency under 800ms', 'Realistic voice synthesis', 'Post-call summary transcripts', 'Direct Twilio integration'],
    demoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&auto=format&fit=crop&q=80'
  }
];

const INITIAL_INTEGRATIONS: Integration[] = [
  { id: 'int-1', name: 'OpenAI', slug: 'openai', category: 'LLMs', description: 'Advanced GPT-4o models for reasoning and text generation.' },
  { id: 'int-2', name: 'Claude', slug: 'claude', category: 'LLMs', description: 'Claude 3.5 Sonnet integration for complex logic and coding.' },
  { id: 'int-3', name: 'Gemini', slug: 'gemini', category: 'LLMs', description: 'Google Gemini Pro models for multimodal automation tasks.' },
  { id: 'int-4', name: 'Zapier', slug: 'zapier', category: 'Workflows', description: 'Connect over 6,000+ popular SaaS applications.' },
  { id: 'int-5', name: 'Make.com', slug: 'make', category: 'Workflows', description: 'Design complex multi-step automated sequences visually.' },
  { id: 'int-6', name: 'HubSpot', slug: 'hubspot', category: 'CRM', description: 'Keep contacts, deals, and notes in complete synchronization.' },
  { id: 'int-7', name: 'Salesforce', slug: 'salesforce', category: 'CRM', description: 'Enterprise-grade pipeline and customer management sync.' },
  { id: 'int-8', name: 'Slack', slug: 'slack', category: 'Chat', description: 'Alert teams and trigger agents directly from your channels.' },
  { id: 'int-9', name: 'Notion', slug: 'notion', category: 'Database', description: 'Organize leads, contents, and logs in workspace tables.' },
  { id: 'int-10', name: 'WhatsApp', slug: 'whatsapp', category: 'Chat', description: 'Conversational messages via WhatsApp API.' },
  { id: 'int-11', name: 'Stripe', slug: 'stripe', category: 'Finance', description: 'Invoices, payments, and subscription events.' },
  { id: 'int-12', name: 'Calendly', slug: 'calendly', category: 'Meetings', description: 'Book consultations and demo slots seamlessly.' }
];

const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Acme Corp Scales Sales Pipeline by 340%',
    slug: 'acme-corp-pipeline',
    client: 'Acme Software Labs',
    logoUrl: 'OpenAI',
    metrics: { revenueGrowth: '+340%', timeSaved: '45 hrs/wk', leadsGenerated: '1,200+', roi: '8.4x' },
    beforeText: 'Sales representatives were spending 4 hours a day researching contacts, manually compiling lists, and typing cold outreach emails with low reply rates.',
    afterText: 'Implemented the AI Sales Closer and Lead Scraper, automating lead generation, contact validation, personalized copy editing, and booking demos. Inbound pipeline expanded instantly.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'cs-2',
    title: 'WhatsApp Automation Saves 40 Hours for BetaShop',
    slug: 'betashop-whatsapp',
    client: 'BetaShop E-Commerce',
    logoUrl: 'Shopify',
    metrics: { revenueGrowth: '+180%', timeSaved: '42 hrs/wk', leadsGenerated: '4,500+', roi: '12x' },
    beforeText: 'Customer support teams struggled to answer user inquiries regarding delivery status, refunds, and size guides on WhatsApp, leading to high drop-offs.',
    afterText: 'Configured the WhatsApp Lead Nurturer and Customer Support Hub, letting customers fetch order statuses in real-time, ask FAQ queries, and receive dynamic coupon alerts. Support ticket volume fell by 62%.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Future of AI Agents in B2B Sales',
    slug: 'future-ai-agents-b2b-sales',
    content: 'The B2B sales landscapes are witnessing a massive paradigm shift. Traditional forms of cold outreach and manually qualified leads are giving way to autonomous AI agents that operate 24/7. These agents analyze buying signals, perform company research, craft hyper-personalized emails, and even schedule demos in target calendars. In this article, we outline how businesses can deploy Sales Agents to scale lead generation while reducing cost-per-acquisition by up to 70%...',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    author: 'Pukhraj Sharma',
    category: 'AI Agents',
    publishedAt: '2026-06-10T12:00:00Z'
  },
  {
    id: 'blog-2',
    title: 'How to Automate WhatsApp Marketing with AI',
    slug: 'automate-whatsapp-marketing-ai',
    content: 'WhatsApp has an open rate of over 98%, making it one of the most effective customer communication platforms. However, sending broadcasts manually is tedious and risks number bans. With the WhatsApp Cloud API and LLM-powered nodes, businesses can set up compliant, highly interactive drip campaigns that guide users from interest to checkout automatically. Learn the step-by-step process of configuring a webhook and conversational logic...',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    author: 'Pukhraj Sharma',
    category: 'Marketing',
    publishedAt: '2026-06-08T09:30:00Z'
  },
  {
    id: 'blog-3',
    title: 'Building a High-Converting Automation Agency',
    slug: 'building-automation-agency',
    content: 'As companies race to optimize budgets, the demand for business automation is exploding. Launching an AI Automation Agency (AAA) involves defining concrete workflows (such as CRM sync, social auto-responders, or email lead qualifiers) and selling them as packages. In this guide, we detail how to package services, build visual workflow demonstrations, and charge recurring fees for maintaining integrations...',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    author: 'Tech Advisor Team',
    category: 'Business Growth',
    publishedAt: '2026-06-05T15:00:00Z'
  }
];

const INITIAL_REVIEWS: Review[] = [
  { id: 'rev-1', userId: 'usr-1', userName: 'Arjun Mehta', userAvatar: 'https://i.pravatar.cc/100?img=11', productId: 'prod-1', rating: 5, comment: 'We deployed the AI Sales Closer last month. It booked 14 high-quality demos with enterprise prospects without any rep intervention. Absolutely mind-blowing.', createdAt: '2026-06-09' },
  { id: 'rev-2', userId: 'usr-2', userName: 'Sarah Jenkins', userAvatar: 'https://i.pravatar.cc/100?img=32', productId: 'prod-2', rating: 4, comment: 'Saves our client success team dozens of hours. Integration with our custom CRM took less than 15 minutes. Highly recommend!', createdAt: '2026-06-08' }
];

// Browser state sync
function getStorageItem<T>(key: string, initial: T): T {
  if (typeof window === 'undefined') return initial;
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(item);
}

function setStorageItem<T>(key: string, value: T): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

// Mock DB Engine
export const dbMock = {
  // Read operations
  getCategories(): Category[] {
    return getStorageItem('yuva_categories', INITIAL_CATEGORIES);
  },
  
  getProducts(): Product[] {
    const prods = getStorageItem('yuva_products', INITIAL_PRODUCTS);
    const cats = this.getCategories();
    return prods.map(p => ({
      ...p,
      categoryName: cats.find(c => c.id === p.categoryId)?.name || 'General'
    }));
  },
  
  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id || p.slug === id);
  },
  
  getIntegrations(): Integration[] {
    return getStorageItem('yuva_integrations', INITIAL_INTEGRATIONS);
  },
  
  getCaseStudies(): CaseStudy[] {
    return getStorageItem('yuva_case_studies', INITIAL_CASE_STUDIES);
  },
  
  getBlogs(): BlogPost[] {
    return getStorageItem('yuva_blogs', INITIAL_BLOGS);
  },
  
  getBlogBySlug(slug: string): BlogPost | undefined {
    return this.getBlogs().find(b => b.slug === slug);
  },
  
  getReviews(productId: string): Review[] {
    const revs = getStorageItem('yuva_reviews', INITIAL_REVIEWS);
    return revs.filter(r => r.productId === productId);
  },
  
  getOrders(): Order[] {
    return getStorageItem('yuva_orders', [
      { id: 'ord-mock-1', userId: 'usr-current', totalAmount: 14999, status: 'completed', paymentId: 'ch_stripe_mock_123', gateway: 'stripe', createdAt: '2026-06-11T12:00:00Z' }
    ]);
  },
  
  getBookings(): Booking[] {
    return getStorageItem('yuva_bookings', []);
  },
  
  getLeads(): Lead[] {
    return getStorageItem('yuva_leads', []);
  },
  
  getSupportTickets(): SupportTicket[] {
    return getStorageItem('yuva_tickets', [
      {
        id: 'tkt-1',
        userId: 'usr-current',
        subject: 'Configuration of WhatsApp Cloud API Webhook',
        status: 'open',
        priority: 'high',
        messages: [
          { sender: 'user', text: 'Hi, I purchased the WhatsApp Lead Nurturer. How do I configure my webhook to point to my server?', timestamp: '2026-06-11T10:00:00Z' },
          { sender: 'agent', text: 'Hello! You can find detailed steps in the /docs folder, but simply head to developers.facebook.com, paste your dashboard URL, and enter your verify token.', timestamp: '2026-06-11T10:15:00Z' }
        ],
        createdAt: '2026-06-11T10:00:00Z'
      }
    ]);
  },

  // Write operations
  addOrder(productId: string, totalAmount: number, gateway: 'stripe' | 'razorpay'): Order {
    const orders = this.getOrders();
    const product = this.getProductById(productId);
    const newOrder: Order = {
      id: `ord-${Math.random().toString(36).substr(2, 9)}`,
      userId: 'usr-current',
      totalAmount,
      status: 'completed',
      paymentId: `ch_${gateway}_mock_${Math.random().toString(36).substr(2, 9)}`,
      gateway,
      createdAt: new Date().toISOString(),
      productTitle: product?.title || 'Custom Automation Service'
    };
    orders.unshift(newOrder);
    setStorageItem('yuva_orders', orders);
    return newOrder;
  },
  
  addBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
    const bookings = this.getBookings();
    const newBooking: Booking = {
      ...booking,
      id: `bk-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    setStorageItem('yuva_bookings', bookings);
    return newBooking;
  },
  
  addLead(lead: Omit<Lead, 'id' | 'createdAt'>): Lead {
    const leads = this.getLeads();
    const newLead: Lead = {
      ...lead,
      id: `ld-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    leads.push(newLead);
    setStorageItem('yuva_leads', leads);
    return newLead;
  },
  
  addReview(productId: string, rating: number, comment: string): Review {
    const reviews = getStorageItem('yuva_reviews', INITIAL_REVIEWS);
    const newReview: Review = {
      id: `rev-${Math.random().toString(36).substr(2, 9)}`,
      userId: 'usr-current',
      userName: 'Valued Client (You)',
      userAvatar: 'https://i.pravatar.cc/100?img=12',
      productId,
      rating,
      comment,
      createdAt: new Date().toISOString().split('T')[0]
    };
    reviews.unshift(newReview);
    setStorageItem('yuva_reviews', reviews);
    
    // Update product average rating
    const prods = this.getProducts();
    const prod = prods.find(p => p.id === productId);
    if (prod) {
      const prodRevs = reviews.filter(r => r.productId === productId);
      const avgRating = prodRevs.reduce((acc, curr) => acc + curr.rating, 0) / prodRevs.length;
      prod.rating = parseFloat(avgRating.toFixed(2));
      setStorageItem('yuva_products', prods);
    }
    
    return newReview;
  },
  
  addTicket(subject: string, priority: 'low' | 'medium' | 'high', message: string): SupportTicket {
    const tickets = this.getSupportTickets();
    const newTicket: SupportTicket = {
      id: `tkt-${Math.random().toString(36).substr(2, 9)}`,
      userId: 'usr-current',
      subject,
      status: 'open',
      priority,
      messages: [
        { sender: 'user', text: message, timestamp: new Date().toISOString() }
      ],
      createdAt: new Date().toISOString()
    };
    tickets.unshift(newTicket);
    setStorageItem('yuva_tickets', tickets);
    return newTicket;
  },
  
  replyToTicket(ticketId: string, text: string, sender: 'user' | 'agent' = 'user'): SupportTicket | undefined {
    const tickets = this.getSupportTickets();
    const ticketIndex = tickets.findIndex(t => t.id === ticketId);
    if (ticketIndex === -1) return undefined;
    
    tickets[ticketIndex].messages.push({
      sender,
      text,
      timestamp: new Date().toISOString()
    });
    
    // Automatically reply as support agent after a second if user replied
    if (sender === 'user') {
      tickets[ticketIndex].status = 'pending';
      setTimeout(() => {
        const updatedTkts = getStorageItem('yuva_tickets', [] as SupportTicket[]);
        const curIdx = updatedTkts.findIndex(t => t.id === ticketId);
        if (curIdx !== -1) {
          updatedTkts[curIdx].messages.push({
            sender: 'agent',
            text: "Thank you for the reply. Our engineering team is currently investigating this and will update you shortly.",
            timestamp: new Date().toISOString()
          });
          updatedTkts[curIdx].status = 'open';
          setStorageItem('yuva_tickets', updatedTkts);
        }
      }, 3000);
    }
    
    setStorageItem('yuva_tickets', tickets);
    return tickets[ticketIndex];
  },

  getSubscriptionPlan(): string {
    if (typeof window === 'undefined') return 'starter';
    return localStorage.getItem('yuva_subscription_plan') || 'starter';
  },

  updateSubscriptionPlan(plan: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('yuva_subscription_plan', plan);
    }
  }
};
