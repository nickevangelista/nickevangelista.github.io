export interface NavItem {
  label: string;
  href: string;
}

export interface HeroLink {
  label: string;
  href: string;
}

export interface Facet {
  glyph: string;
  key: string;
  value: string;
}

export interface Language {
  name: string;
  bar: string;
  level: string;
  muted: boolean;
}

export interface TimelineStep {
  side: 'left' | 'right';
  glyph: string;
  date: string;
  kind: string;
  title: string;
  place: string;
  line: string;
}

export interface LeadProject {
  kind: string;
  title: string;
  line: string;
  contributionsHeading: string;
  contributions: string[];
  stack: string;
  href: string;
  linkLabel: string;
  credit: string;
}

export interface SecondaryProject {
  kind: string;
  figure: string;
  caption: string;
  title: string;
  description: string;
  stack: string;
  href?: string;
  linkLabel?: string;
}

export interface AlsoItem {
  text: string;
  href: string;
}

export interface ContactItem {
  label: string;
  text: string;
  href?: string;
  external?: boolean;
}

function progressBar(filled: number): string {
  return '[' + '#'.repeat(filled) + '-'.repeat(10 - filled) + ']';
}

export const site = {
  title: 'Nícolas Evangelista — AI & Full-stack Engineer',
  description:
    'AI and full-stack engineer. I build search APIs and MCP servers that let AI agents use public knowledge, and research GPU-accelerated medical imaging.',
  name: 'Nícolas Evangelista',
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Journey', href: '#path' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#summit' },
    { label: 'Résumé', href: '/resume.pdf' },
  ] satisfies NavItem[],
};

export const hero = {
  ariaLabel: 'Base',
  mountainAriaLabel:
    'Mount Fuji drawn in ASCII characters, a dotted trail climbing to the summit',
  headline:
    'I make knowledge usable by AI, from public search APIs down to GPU kernels.',
  supporting:
    'AI and full-stack engineer on the Climate Insights Directory, working in English with teams in the US, the UK, Uruguay and Thailand.',
  links: [
    { label: 'See the work', href: '#work' },
    { label: 'Résumé', href: '/resume.pdf' },
  ] satisfies HeroLink[],
  altitude: 'Alt. 0 m · Base',
  scrollPrompt: 'Scroll to begin the ascent ↓',
  scrollHref: '#work',
  availability: 'Guaíba, Brazil · UTC−3',
};

export const artifacts = {
  id: 'work',
  camp: 'CAMP I · 1,000 M',
  heading: "What I've built",
  lead: {
    kind: 'PROFESSIONAL · LIVE',
    title: 'Climate Insights Directory',
    line: 'A public library of climate research from civil society, built so that both people and AI agents can find it and cite it.',
    contributionsHeading: 'What I did',
    contributions: [
      'Recommended the architecture the client approved: Astro, Strapi and PostgreSQL.',
      'Built the public search API and the MCP server that let AI agents query the library directly.',
      'Built the search itself: advanced filters, a geography tree, and regions that include their member countries.',
      'Run technical conversations with the client in English.',
    ],
    stack: 'Astro · Strapi · PostgreSQL · TypeScript · MCP',
    href: 'https://climateinsightsdirectory.org',
    linkLabel: 'Visit the site ↗',
    credit: 'Built with the team at Infinilabs.',
  } satisfies LeadProject,
  secondary: [
    {
      kind: 'RESEARCH',
      figure: '3.1×',
      caption: 'faster than the PyTorch baseline',
      title: 'GPU Medical Imaging Engine',
      description:
        'A native C++ inference engine with my own CUDA kernels for image enhancement. It cut latency from 13.4 ms to 4.3 ms per image on a laptop GPU.',
      stack: 'C++17 · CUDA · LibTorch',
    },
    {
      kind: 'OPEN SOURCE',
      figure: '3B',
      caption: 'parameters, running fully offline',
      title: 'Physics Teacher',
      description:
        'A small language model I fine-tuned to teach physics in Portuguese, with retrieval over textbooks so its answers come from the reference material.',
      stack: 'Qwen 2.5 · QLoRA · LlamaIndex · ChromaDB',
      href: 'https://github.com/nickevangelista/physics-teacher-slm',
      linkLabel: 'Source on GitHub ↗',
    },
  ] satisfies SecondaryProject[],
  alsoLabel: 'Also',
  also: [
    {
      text: 'AI Council, a Go CLI where several AI agents vote on the best answer',
      href: 'https://github.com/nickevangelista/aicouncil-cli',
    },
    {
      text: '32-bit MIPS processor in VHDL with a custom store-and-add instruction, built with Lorenzo Schaffer',
      href: 'https://github.com/nickevangelista/trabalho-org-mips',
    },
  ] satisfies AlsoItem[],
};

export const journey = {
  id: 'path',
  camp: 'CAMP II · 2,300 M',
  heading: 'The path is being made',
  legend: '◇ Study   ○ Research   △ Teaching   □ Work   ✦ Milestone',
  leftColumn: 'LEARNING',
  rightColumn: 'WORK',
  steps: [
    {
      side: 'left',
      glyph: '△',
      date: '2023',
      kind: 'TEACHING',
      title: 'Math tutor',
      place: 'Instituto Educacional Dimensão · Guaíba',
      line: 'In my last year of high school I taught math classes to other students and helped my teacher write the exams.',
    },
    {
      side: 'left',
      glyph: '◇',
      date: 'MAR 2024 – NOW',
      kind: 'STUDY',
      title: 'Computer Engineering',
      place: 'UERGS · State University of Rio Grande do Sul',
      line: 'Six semesters done, from digital circuits and computer architecture to data structures and systems programming.',
    },
    {
      side: 'left',
      glyph: '✦',
      date: '2024',
      kind: 'MILESTONE',
      title: '3rd place, UERGS Hackathon',
      place: 'STREE',
      line: 'Designed STREE, a running app in the spirit of Strava where the distance you run helps plant trees.',
    },
    {
      side: 'left',
      glyph: '△',
      date: 'APR 2025 – NOW',
      kind: 'TEACHING',
      title: 'Monitor for students with disabilities',
      place: 'UERGS',
      line: 'One-on-one support across every subject of the Computer Engineering course, working with faculty on accessibility.',
    },
    {
      side: 'right',
      glyph: '□',
      date: 'FEB 2026 – NOW',
      kind: 'WORK',
      title: 'Full-stack & AI Engineer, intern',
      place: 'Infinilabs',
      line: 'Started by building contracts with digital signatures for a sports travel agency. Now I work on the architecture, search and AI access of the Climate Insights Directory, and give internal talks on RAG, small language models and agent observability.',
    },
    {
      side: 'left',
      glyph: '○',
      date: 'APR 2026 – NOW',
      kind: 'RESEARCH',
      title: 'Undergraduate research',
      place: 'UERGS',
      line: 'Began with GPU-accelerated X-ray diagnosis. Now moving to brain tumours in MRI, first in 2D and then in 3D, asking whether segmenting the tumour first makes classification more accurate.',
    },
    {
      side: 'left',
      glyph: '✦',
      date: 'NOV 2026',
      kind: 'MILESTONE',
      title: '2nd place, UERGS Hackathon',
      place: 'All engineering courses',
      line: 'Two years after third place, one step higher.',
    },
  ] satisfies TimelineStep[],
  next: {
    dots: '· · ·',
    label: '2027 · NEXT',
    headline: 'The path continues.',
    subline:
      'Next: 3D brain imaging, and AI systems that show their sources.',
  },
};

export const about = {
  id: 'about',
  camp: 'CAMP III · 3,200 M',
  heading: 'Who walks this path',
  paragraphs: [
    "I'm a Computer Engineering student in southern Brazil who works as an AI and full-stack engineer, researches medical imaging, and supports students with disabilities at my university.",
    'I like the whole depth of the problem. Some weeks that means talking an architecture through with a client in English. Others it means writing a CUDA kernel, or explaining the same circuit three different ways until it clicks for someone.',
  ],
  studying: {
    label: 'Currently studying — ',
    value:
      'brain MRI segmentation · small language models · agent observability · GPU programming',
  },
  away: 'Away from the keyboard: running the mile and the 5K, guitar and piano, writing horror stories.',
  certificate:
    'Certified: BluePex Cybersecurity Framework Professional, 2026',
  facets: [
    { glyph: '◇', key: 'STUDENT', value: 'Computer Engineering · UERGS' },
    { glyph: '○', key: 'RESEARCHER', value: 'Medical imaging · brain MRI' },
    { glyph: '△', key: 'MONITOR', value: 'Students with disabilities · UERGS' },
    { glyph: '□', key: 'ENGINEER', value: 'Full-stack & AI · Infinilabs' },
  ] satisfies Facet[],
  languagesHeading: 'LANGUAGES',
  languages: [
    { name: 'Portuguese', bar: progressBar(10), level: 'Native', muted: false },
    { name: 'English', bar: progressBar(8), level: 'Advanced', muted: false },
    { name: 'Spanish', bar: progressBar(6), level: 'Intermediate', muted: false },
    { name: 'German', bar: '[·---------]', level: 'Next on the path', muted: true },
    { name: 'French', bar: '[·---------]', level: 'Next on the path', muted: true },
  ] satisfies Language[],
};

export const summit = {
  id: 'summit',
  camp: 'SUMMIT · 3,776 M',
  heading: 'Write back.',
  note: 'Open to conversations and collaborations — anywhere in the world.',
  letterAriaLabel:
    'A letter: In my restless dreams, I see my path... A summit I have not reached yet, and the people I will climb it with. If you are one of them, write back. Signed, Nícolas Evangelista.',
  contacts: [
    {
      label: 'EMAIL',
      text: 'nicolas-evangelista@uergs.edu.br',
      href: 'mailto:nicolas-evangelista@uergs.edu.br',
    },
    {
      label: 'LINKEDIN',
      text: '/in/nicolasevangelista ↗',
      href: 'https://linkedin.com/in/nicolasevangelista',
      external: true,
    },
    {
      label: 'GITHUB',
      text: '@nickevangelista ↗',
      href: 'https://github.com/nickevangelista',
      external: true,
    },
    {
      label: 'RÉSUMÉ',
      text: 'Download PDF ↓',
      href: '/resume.pdf',
    },
    {
      label: 'BASED IN',
      text: 'Guaíba, RS, Brazil · UTC−3',
    },
    {
      label: 'SPEAKS',
      text: 'English · Portuguese · Spanish',
    },
  ] satisfies ContactItem[],
  colophon: 'THE PATH IS BEING MADE · MMXXVII',
};
