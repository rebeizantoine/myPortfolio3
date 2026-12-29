export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Lane {
  label: string;
  steps: string[];
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  /** Featured projects get a full row on the home page. The others share a grid. */
  featured: boolean;
  summary: string;
  overview: string[];
  /** How a request travels through the system, in order. */
  flow?: Lane[];
  features: { title: string; text: string }[];
  /** Engineering choices, each with what it costs. */
  decisions?: { title: string; text: string }[];
  limits?: string[];
  stack: string[];
  /** Leave out `live` when the public demo isn't in a state you'd want a visitor to see. */
  links: { live?: string; code?: { label: string; href: string }[] };
  /** The first one is the cover. */
  shots: [Shot, ...Shot[]];
  video?: string;
}

export const projects: Project[] = [
  {
    slug: 'documind',
    name: 'DocuMind',
    kind: 'AI document search',
    featured: true,
    summary: 'Upload a document, ask a question, and read the passages behind every answer.',
    overview: [
      'DocuMind answers questions about a PDF or text file. The model is told to use only that file, and the app shows the passages it was given, so the reader can check the answer instead of trusting it.',
      'I built both halves: a Next.js web app and an Express API with accounts, tests, continuous integration and interactive API docs.',
    ],
    flow: [
      { label: 'Upload', steps: ['PDF or text file', 'Extract the text', 'Split into overlapping chunks', 'Create embeddings', 'Store in MongoDB'] },
      { label: 'Ask', steps: ['Question', 'Embed the question', 'Rank chunks by similarity', 'Send the top 5 to the model', 'Answer with sources and cost'] },
    ],
    features: [
      { title: 'Answers you can check', text: 'Every answer lists its source passages, token count and estimated cost.' },
      { title: 'Private accounts', text: 'Each user sees only their own documents, and the API enforces it on every request.' },
      { title: 'Tested against real services', text: 'API tests send real HTTP requests to a real MongoDB. Only OpenAI is replaced with a fake.' },
      { title: 'Clear failures', text: 'Unreadable files, rate limits and expired sessions each get their own message.' },
    ],
    decisions: [
      {
        title: 'Ownership is part of every query',
        text: 'Documents are fetched by id and owner together. Someone else’s document returns the same 404 as one that doesn’t exist, so ids can’t be probed.',
      },
      {
        title: 'No vector database yet',
        text: 'A question searches one document of at most 400 chunks, so scanning them all is simple and exact. Searching across many documents would change that, and MongoDB Atlas Vector Search would be the next step.',
      },
      {
        title: 'Uploads are processed during the request',
        text: 'This keeps the system small, but a long file holds the connection open. A job queue would fix it, at the price of another moving part.',
      },
    ],
    limits: [
      'Scanned PDFs are refused, because there is no text recognition.',
      'Rate limits are kept in memory, so each running instance counts separately.',
      'Telling the model to stay within the document lowers the risk of a wrong answer but doesn’t remove it.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'OpenAI API', 'Docker', 'GitHub Actions'],
    links: {
      live: 'https://documind-line.onrender.com/',
      code: [
        { label: 'Web app code', href: 'https://github.com/rebeizantoine/documind' },
        { label: 'API code', href: 'https://github.com/rebeizantoine/documind-backend' },
      ],
    },
    shots: [
      { src: '/media/documind-answer.webp', alt: 'DocuMind answering a question about a refund policy, with the source passage and cost shown below the answer', width: 1200, height: 808 },
      { src: '/media/documind-home.webp', alt: 'DocuMind home page', width: 1373, height: 858 },
    ],
  },
  {
    slug: 'mawjoudonline',
    name: 'Mawjoudonline',
    kind: 'Online marketplace',
    featured: true,
    summary: 'A Lebanese marketplace with thousands of products, in English, Arabic and French.',
    overview: [
      'Mawjoudonline sells electronics, appliances, tools, beauty and more across 18 departments, with delivery to every part of Lebanon and payment in cash on arrival. I built the whole platform.',
      'It’s written in Laravel, with Livewire and Alpine.js for the interactive parts. Pages arrive ready to read, and only the pieces that need to change are updated.',
    ],
    flow: [
      { label: 'Shopping', steps: ['Search, browse or set a budget', 'Add to cart', 'Order with cash on delivery', 'Track the order'] },
    ],
    features: [
      { title: 'Three languages, two directions', text: 'The Arabic version mirrors the whole layout from right to left, down to the menus and icons.' },
      { title: 'A catalogue people can search', text: '18 departments and more than 80 subcategories, with search, price limits and flash deals.' },
      { title: 'Help with choosing', text: 'A laptop finder asks about use, budget and screen size, then shows what’s in stock.' },
      { title: 'Customer accounts', text: 'Sign-in with Google or email, wishlists and order tracking.' },
      { title: 'Installable app', text: 'The site can be added to a phone’s home screen and send order updates as notifications.' },
    ],
    stack: ['Laravel', 'PHP', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'Cloudflare'],
    links: { live: 'https://mawjoudonline.com/en' },
    shots: [
      { src: '/media/mawjoud-home.webp', alt: 'Mawjoudonline home page in English', width: 1379, height: 692 },
      { src: '/media/mawjoud-arabic.webp', alt: 'The laptop finder in Arabic, laid out from right to left', width: 1379, height: 690 },
    ],
  },
  {
    slug: 'compuworld',
    name: 'CompuWorld',
    kind: 'Online computer store',
    featured: false,
    summary: 'The online store of a Lebanese computer retailer founded in 1991, with more than 2,200 products.',
    overview: [
      'CompuWorld has sold computers in Lebanon since 1991 and has showrooms in Dekwaneh and Jeita. I built its online store, which carries laptops, desktops, components, networking and printers for homes and businesses.',
    ],
    features: [
      { title: 'A large catalogue made simple', text: 'More than 2,200 products, reached by category, by brand or from a search box at the top of the home page.' },
      { title: 'Two kinds of customer', text: 'Shoppers order online, while companies can ask for a formal quote.' },
      { title: 'Payments that fit the market', text: 'Cash on delivery and local transfer services such as Whish and OMT.' },
      { title: 'Help choosing a laptop', text: 'A short quiz narrows the range by use and budget.' },
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor'],
    links: { live: 'https://www.compuworld.me/' },
    shots: [{ src: '/media/compuworld-home.webp', alt: 'CompuWorld home page with product search and categories', width: 1024, height: 645 }],
  },
  {
    slug: 'promptsphere',
    name: 'PromptSphere',
    kind: 'AI SaaS platform',
    featured: false,
    summary: 'One question goes to several AI models, and the best response comes back.',
    overview: [
      'PromptSphere sends a question to several language models, evaluates what they return and picks a final answer. The other responses stay available for comparison.',
      'Around that sit the everyday jobs people use AI for: making documents, reading spreadsheets, drafting emails and practising code.',
    ],
    flow: [
      { label: 'Basic mode', steps: ['Question', 'One model', 'Fast answer'] },
      { label: 'Pro mode', steps: ['Question', 'Several models at once', 'Evaluate the responses', 'Selected answer, with the others alongside'] },
    ],
    features: [
      { title: 'Document generator', text: 'Creates PDF and Excel files from settings the user chooses.' },
      { title: 'Spreadsheet questions', text: 'Upload a CSV and ask about the data in plain language.' },
      { title: 'Email drafting', text: 'Turns a rough note into a finished email.' },
      { title: 'Coding practice', text: 'Generates a new exercise by language and difficulty.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'LLM APIs'],
    links: { live: 'https://promptsphere.onrender.com' },
    shots: [
      { src: '/media/promptsphere-home.webp', alt: 'PromptSphere home page with its list of AI tools', width: 1400, height: 875 },
      { src: '/media/promptsphere-generator.webp', alt: 'Document generator form', width: 1400, height: 682 },
      { src: '/media/promptsphere-email.webp', alt: 'Email drafter with a finished draft', width: 1400, height: 682 },
    ],
    video: '/media/promptsphere-demo.mp4',
  },
  {
    slug: 'bridging-brushes',
    name: 'Bridging Brushes',
    kind: 'Artist and collector platform',
    featured: false,
    summary: 'Connects artists with collectors through profiles, collections and exhibitions.',
    overview: [
      'Bridging Brushes is an arts organisation that connects artists with collectors. I built its public website, where visitors browse artists, collections and exhibitions, along with the API, the data models and the dashboard behind it.',
    ],
    flow: [{ label: 'Publishing', steps: ['Team edits in the dashboard', 'Saved to MongoDB', 'Live on the public site'] }],
    features: [
      { title: 'Artist profiles', text: 'Each artist has a page for their background, pitch and latest work.' },
      { title: 'Exhibitions', text: 'Past, current and upcoming events with their details.' },
      { title: 'Content dashboard', text: 'The team chooses what is featured and updates pages without touching code.' },
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    links: { live: 'https://bridgingbrushes.com/' },
    shots: [
      { src: '/media/bridging-brushes-home.webp', alt: 'Bridging Brushes home page', width: 1379, height: 861 },
      { src: '/media/bridging-brushes-dashboard.webp', alt: 'Dashboard for choosing the featured artists', width: 1400, height: 571 },
    ],
    video: '/media/bridging-brushes-demo.mp4',
  },
  {
    slug: 'outbox',
    name: 'Outbox',
    kind: 'Shopify store',
    featured: false,
    summary: 'A Shopify store for a Lebanese maker of steel furniture and metal wall art.',
    overview: [
      'Outbox makes steel furniture, wall art and custom metalwork. I customised its Shopify storefront so that customers can find products easily on any screen and the team can keep the catalogue up to date.',
    ],
    features: [
      { title: 'Responsive storefront', text: 'Shopify theme customised with Liquid, HTML, CSS and JavaScript.' },
      { title: 'Navigation', text: 'Menus that lead through a wide catalogue by product type.' },
      { title: 'Product management', text: 'Products organised so the team can maintain them in Shopify.' },
    ],
    stack: ['Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://www.outbox.sarl/' },
    shots: [{ src: '/media/outbox-home.webp', alt: 'Outbox storefront home page', width: 1374, height: 695 }],
  },
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);
