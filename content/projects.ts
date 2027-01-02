// One entry per project. Order here is the order on the home page.
//
// Adding a project:
//   1. Put its hover cards in public/cards as <cards>-1.webp, <cards>-2.webp … (4:3, about 520×390)
//   2. Put a 1200×630 link preview in public/og/<slug>.jpg
//   3. Add an entry below. The home row, the page and the sitemap follow from it.

export type Figure = { src: string; width: number; height: number; alt: string; caption?: string }
export type Section = { heading: string; body: string[] }

export type Project = {
  slug: string
  title: string
  /** File name prefix and number of the cards that orbit on hover. */
  cards: { name: string; count: number }
  summary: string
  year: string
  stack: string[]
  links: { label: string; href: string }[]
  /** Shown in order, full width for figures and text column for sections. */
  story: (Figure | Section)[]
}

export const projects: Project[] = [
  {
    slug: 'argus',
    title: 'Argus',
    cards: { name: 'argus', count: 6 },
    summary:
      'An AI code reviewer for pull requests and local changes. It sends a diff to any OpenAI-compatible model and reports bugs, security issues and performance problems as inline comments.',
    year: '2026',
    stack: ['Python', 'FastAPI', 'React', 'Docker'],
    links: [
      { label: 'Code', href: 'https://github.com/sisodiajatin/Argus---Ai-Code-Review-Assistant' },
      { label: 'PyPI', href: 'https://pypi.org/project/argus-ai-review/' },
    ],
    story: [
      { src: '/cards/argus-l1.webp', width: 1090, height: 790, alt: 'Argus in the terminal, flagging a SQL injection and an N+1 query with a suggested fix for each.' },
      {
        heading: 'Three ways to run it',
        body: [
          'A command-line tool for checking your own changes before you push, a GitHub Action for CI, and a GitHub App server that reviews every pull request on its own.',
          'Each new push triggers a fresh review, and Argus sets a commit status check so a critical finding can block the merge. A review that fails never reports as clean.',
        ],
      },
      { src: '/cards/argus-l2.webp', width: 1400, height: 640, alt: 'The Argus dashboard, showing repositories, pull requests reviewed, total findings and critical issues.' },
      {
        heading: 'The dashboard',
        body: ['A FastAPI and React dashboard tracks every review, with analytics per repository and a button to run one again. It deploys on Docker, Railway or Render.'],
      },
    ],
  },
  {
    slug: 'sentinel',
    title: 'Sentinel',
    cards: { name: 'sentinel', count: 6 },
    summary:
      'A live map of DDoS attacks. Events stream in from public threat-intelligence feeds and arc across a 3D globe or a flat map as they happen.',
    year: '2026',
    stack: ['React', 'TypeScript', 'D3.js', 'Node.js'],
    links: [
      { label: 'Live site', href: 'https://sentinel-d-dos-attack-map.vercel.app' },
      { label: 'Code', href: 'https://github.com/sisodiajatin/Sentinel-DDos-Attack-Map' },
    ],
    story: [
      { src: '/cards/sentinel-l1.webp', width: 1400, height: 629, alt: 'Sentinel’s flat map view, with attack paths between cities and a detail panel open on one event.' },
      {
        heading: 'Where the data comes from',
        body: [
          'A serverless Node.js backend pulls from AbuseIPDB and AlienVault OTX. A simulation mode generates synthetic attacks for demos, and a mixed mode combines the two.',
          'Every event is stored in the browser with IndexedDB, so an attack sequence can be rewound and replayed offline.',
        ],
      },
      { src: '/cards/sentinel-l2.webp', width: 1000, height: 720, alt: 'An AI-written threat report on a UDP flood, with target, source, vector and confidence.' },
      {
        heading: 'Asking what happened',
        body: ['Select an event and Gemini writes a short report on it: the attack vector, how confident it is, and what to do about it.'],
      },
    ],
  },
  {
    slug: 'forgery-lab',
    title: 'Forgery Lab',
    cards: { name: 'forgery', count: 6 },
    summary:
      'A stress test for AI-text detectors, built at the NYC Non-Slop Hackathon. AI forgers write fake paragraphs in the voice of real documents and rewrite them each time they get caught.',
    year: '2026',
    stack: ['Python', 'FastAPI', 'Modal', 'vLLM', 'Reducto', 'Pangram'],
    links: [
      { label: 'Live site', href: 'https://jatinsisodiausa--forgery-lab-web.us-east.modal.run' },
      { label: 'Code', href: 'https://github.com/sisodiajatin/Forgery-Lab' },
    ],
    story: [
      { src: '/cards/forgery-l1.webp', width: 1400, height: 653, alt: 'A chart of every attack’s AI score across three rewrites, beside a table of how often each forger model evaded the detector.' },
      {
        heading: 'What it found',
        body: [
          'Across 427 attacks by four forger models on four human-written documents, the detector caught 84.3% on the first try and wrongly flagged none of the 156 real paragraphs.',
          'After up to three rewrites, 32.6% got through. That ranged from 2.7% to 70.1% depending on the model, and the detector was weakest on government and legal prose. It is a strong first filter that is fair to humans, but not proof on its own.',
        ],
      },
      { src: '/cards/forgery-l2.webp', width: 1400, height: 798, alt: 'The human round, asking visitors to pick out three AI-written paragraphs hidden among nine from a government report.' },
      {
        heading: 'The human round',
        body: ['Visitors can try to spot the forgeries themselves and compare their calls with the detector’s. They can also upload a PDF and get a playable board back in about 17 seconds.'],
      },
    ],
  },
  {
    slug: 'patent-style-lora',
    title: 'Patent Style LoRA',
    cards: { name: 'patent', count: 6 },
    summary:
      'A small adapter for Stable Diffusion XL that draws any object as a US design-patent figure: black lines, white page, one centered object.',
    year: '2026',
    stack: ['PyTorch', 'Diffusers', 'SDXL', 'Google Colab'],
    links: [
      { label: 'Model', href: 'https://huggingface.co/Jatin1999/patent-style-lora' },
      { label: 'Code', href: 'https://github.com/sisodiajatin/patent-style-lora' },
    ],
    story: [
      {
        src: '/cards/patent-l1.webp', width: 1400, height: 934,
        alt: 'Six line drawings: a sneaker, a watch, a wheel, a heat sink, a camera and a baseball cap.',
        caption: 'Six of the 24 training figures, from public-domain US design patents.',
      },
      {
        heading: 'The question',
        body: ['Does a small adapter beat a well-written prompt? To find out, prompts and seeds were fixed and the baselines rendered before any training.'],
      },
      {
        heading: 'The answer',
        body: [
          'On objects it had never seen, the LoRA produced a white page 99.8% of the time, against 44.0% for the prompt “patent drawing, black and white line art”. Gray shading fell from 74.6% to 3.8%.',
          'The first run failed with colored backgrounds and a weak trigger word. A noise offset and text-encoder training fixed both. The metrics still miss fake text, extra objects and impossible parts.',
        ],
      },
    ],
  },
  {
    slug: 'scholarly-search',
    title: 'Scholarly',
    cards: { name: 'scholarly', count: 6 },
    summary:
      'A search engine for arXiv papers, built for WPI’s Information Retrieval course. It ranks by title, abstract and author, and opens each paper in a reading view.',
    year: '2026',
    stack: ['Python', 'Django', 'SQLite FTS5'],
    links: [{ label: 'Code', href: 'https://github.com/sisodiajatin/CS547-IR-Scholarly-Search' }],
    story: [
      { src: '/cards/scholarly-l1.webp', width: 1400, height: 1050, alt: 'Results for “neural networks”, with filters on the left and a preview of the top paper on the right.' },
      {
        heading: 'How it ranks',
        body: [
          'The index covers 14,748 papers. Queries are stemmed and scored with weighted BM25, where a match in the title counts five times as much as one in the abstract, and an author match counts twice.',
          'Results can match any word, every word or an exact phrase, and filter by publication year.',
        ],
      },
      { src: '/cards/scholarly-l2.webp', width: 1400, height: 1050, alt: 'The reading view for a single paper, with its abstract, metadata and a BibTeX citation.' },
      {
        heading: 'Reading',
        body: ['Accounts get a private library of saved papers, and any paper exports as BibTeX. The whole thing works from the keyboard.'],
      },
    ],
  },
]

/** The loading animation, in the order cards enter. `width` is relative to a normal card; `cut` is a transparent cut-out. */
export const introCards: { src: string; width: number; cut?: boolean }[] = [
  { src: '/cards/sentinel-1.webp', width: 1.15 },
  { src: '/cards/cut-sneaker.webp', width: 0.95, cut: true },
  { src: '/cards/forgery-3.webp', width: 0.9 },
  { src: '/cards/cut-argus.webp', width: 1, cut: true },
  { src: '/cards/patent-5.webp', width: 0.8 },
  { src: '/cards/forgery-2.webp', width: 1 },
  { src: '/cards/cut-wheel.webp', width: 0.78, cut: true },
  { src: '/cards/scholarly-3.webp', width: 0.95 },
  { src: '/cards/patent-2.webp', width: 0.9 },
  { src: '/cards/argus-2.webp', width: 1.05 },
]
