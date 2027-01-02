// Every word on the home page that isn't a project lives here.

export const site = {
  /** Where the site is deployed, no trailing slash. Used for link previews and the sitemap. */
  url: 'https://the-dev-five.vercel.app',
  name: 'Jatin Sisodia',
  role: 'Software Engineer',
  description:
    'Jatin Sisodia is a software engineer in Jersey City, NJ. AI tooling, full-stack platforms and real-time systems.',
  email: 'jatinsisodiausa@gmail.com',
}

/** The first line reads brighter than the rest. */
export const bio = [
  'I’m Jatin Sisodia, a software engineer building AI tooling, full-stack platforms and real-time systems.',
  'I finished an MS in Computer Science at WPI in May 2026. Before that I spent about a year building modules for a commodity trading platform in C# and ASP.NET.',
  'Based in Jersey City, New Jersey.',
]

export const stack = [
  'TypeScript', 'React', 'Python', 'FastAPI', 'Node.js', 'C#',
  'ASP.NET', 'SQL Server', 'Docker', 'AWS', 'D3.js', 'PyTorch',
]

/** Newest first. `title` is the short form on the home page; the RSS feed uses `fullTitle` and `summary`. */
export const writing = [
  {
    title: 'I built a lab that attacks AI detectors',
    fullTitle: 'I built a lab that attacks AI detectors at the NYC Non-Slop Hackathon. 427 forgeries later',
    summary:
      'Building Forgery Lab at the NYC Non-Slop Hackathon: AI forgers attack the Pangram detector on real documents, which rarely flags human writing but is evaded by determined rewriting about a third of the time.',
    date: '2026-11-30',
    href: 'https://dev.to/sisodiajatin/i-built-a-lab-that-attacks-ai-detectors-at-the-nyc-non-slop-hackathon-427-forgeries-later-1gji',
  },
  {
    title: 'Battle of the CNNs',
    fullTitle: 'Battle of the CNNs: ResNet vs. MobileNet vs. EfficientNet for Fruit Disease Detection',
    summary:
      'Benchmarking three CNN architectures, ResNet, MobileNet and EfficientNet, against each other on a fruit disease classification task.',
    date: '2026-01-14T07:48:39',
    href: 'https://dev.to/sisodiajatin/battle-of-the-cnns-resnet-vs-mobilenet-vs-efficientnet-for-fruit-disease-detection-3ffi',
  },
  {
    title: 'Your face is the playlist',
    fullTitle: 'Your Face is the Playlist: Building an Emotion-Aware Android App',
    summary:
      'Music is personal but playlists are static. Building an Android app that reads facial emotion and picks the music to match.',
    date: '2026-01-11T08:53:10',
    href: 'https://dev.to/sisodiajatin/your-face-is-the-playlist-building-an-emotion-aware-android-app-4e6o',
  },
  {
    title: 'Inside a scholarly search engine',
    fullTitle: 'Inside a Scholarly Search Engine: Indexing, Ranking, and Retrieval',
    summary: 'How the indexing pipeline, ranking function and retrieval layer of a scholarly search engine fit together.',
    date: '2026-01-11T07:35:54',
    href: 'https://dev.to/sisodiajatin/inside-a-scholarly-search-engine-indexing-ranking-and-retrieval-pea',
  },
]

export const experience = [
  { role: 'WPI, MS Computer Science', years: '2024–2026' },
  { role: 'WebCraft-IT, Software Developer', years: '2023–2024' },
  { role: 'Travel Junction Indo, Web Developer Intern', years: '2023' },
]

export const contact = {
  lead: 'For roles, contract work or anything else:',
  links: [
    { title: 'Email', href: `mailto:${site.email}` },
    { title: 'GitHub', href: 'https://github.com/sisodiajatin' },
    { title: 'LinkedIn', href: 'https://linkedin.com/in/jatin-sisodia' },
    { title: 'Resume', href: '/resume.pdf' },
  ],
}

/** Longer facts for /llms.txt, which search engines and AI tools read instead of the page. Published as is. */
export const dossier = {
  experience: [
    'WebCraft-IT, Software Developer, Aug 2023–Jun 2024. Built 10+ modules of a commodity trading platform across the full SDLC in C#, ASP.NET and PHP, supporting 5,000+ daily transactions. Designed the SQL Server schema and built 15+ REST APIs hosted on AWS EC2 to automate data integration across platform modules.',
    'Travel Junction Indo, Web Developer Intern, Apr 2023. Launched a WordPress site with custom theme development and payment gateway integration, digitising the booking workflow. Improved mobile responsiveness, page load time and on-page SEO.',
  ],
  education: [
    'Worcester Polytechnic Institute (Worcester, MA), MS, Computer Science, Aug 2024–May 2026. GPA 3.5/4.0.',
    'Medicaps University (Indore, India), B.Tech, Computer Science, Aug 2019–May 2023. GPA 3.2/4.0.',
  ],
  skills: {
    Languages: ['C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C/C++'],
    Frontend: ['React.js', 'Angular', 'Vue.js', 'D3.js', 'Chart.js', 'Tailwind CSS', 'Framer Motion'],
    Backend: ['ASP.NET', 'Node.js', 'Express.js', 'Flask', 'FastAPI', 'Spring Boot'],
    Databases: ['SQL Server', 'MySQL', 'MongoDB', 'SQLite', 'Elasticsearch'],
    'Cloud & DevOps': ['Docker', 'Kubernetes', 'AWS EC2', 'Azure Functions', 'CI/CD', 'Git'],
  },
}
