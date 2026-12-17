export interface NavItem {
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

export interface Artifact {
  numeral: string;
  kind: string;
  status: string;
  figure: string;
  caption: string;
  title: string;
  stack: string;
  description: string;
  href: string;
  linkLabel: string;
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
  title: 'Nícolas Evangelista — Fullstack & AI Engineer',
  description:
    'Nícolas Evangelista — Computer Engineering student, fullstack developer and AI engineer. Research in GPU-accelerated medical imaging.',
  name: 'Nícolas Evangelista',
  subtitle: 'Computer Engineering · AI · Fullstack',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#path' },
    { label: 'Work', href: '#artifacts' },
    { label: 'Contact', href: '#summit' },
    { label: 'Résumé', href: '/resume.pdf' },
  ] satisfies NavItem[],
};

export const hero = {
  ariaLabel: 'Base',
  mountainAriaLabel:
    'Mount Fuji drawn in ASCII characters, a dotted trail climbing to the summit',
  altitude: 'Alt. 0 m · Base',
  scrollPrompt: 'Scroll to begin the ascent ↓',
  scrollHref: '#about',
  availability: 'Guaíba, Brazil · UTC−3',
};

export const about = {
  id: 'about',
  camp: 'CAMP I · 1,000 M',
  heading: 'Who walks this path',
  paragraphs: [
    'I am a fifth-semester Computer Engineering student at the State University of Rio Grande do Sul (UERGS), a fullstack developer and AI engineer at Infinilabs, an undergraduate researcher in GPU-accelerated medical imaging, and a monitor for students with disabilities.',
    'What ties it together is study. I spend my time at the frontier of AI — reading papers, taking models apart, and learning machine learning from first principles — and then I build with what I learn, down to the GPU kernel.',
  ],
  studying: {
    label: 'Currently studying — ',
    value:
      'CUDA & GPU kernels · RAG and small language models · agent observability · ML fundamentals',
  },
  drawnTo: {
    label: 'Also drawn to — ',
    value:
      'computer architecture · high-performance computing · open source · competitive programming · medicine · geopolitics · Linux & vim',
  },
  facets: [
    { glyph: '◇', key: 'STUDENT', value: 'Computer Engineering · UERGS' },
    { glyph: '○', key: 'RESEARCHER', value: 'GPU-accelerated medical imaging' },
    { glyph: '△', key: 'MONITOR', value: 'Students with disabilities · UERGS' },
    { glyph: '□', key: 'ENGINEER', value: 'Fullstack & AI · Infinilabs' },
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
      glyph: '◇',
      date: '2012 – 2023',
      kind: 'STUDY',
      title: 'Secondary education',
      place: 'Instituto Educacional Dimensão · Guaíba',
      line: 'Where the teaching started: I tutored fellow students in math throughout secondary school.',
    },
    {
      side: 'left',
      glyph: '◇',
      date: '2024 – NOW',
      kind: 'STUDY',
      title: 'Computer Engineering',
      place: 'UERGS · Guaíba, RS',
      line: "Bachelor's degree, now in the fifth semester. Took 3rd place at the UERGS Hackathon in my first year.",
    },
    {
      side: 'left',
      glyph: '△',
      date: 'APR 2025 – NOW',
      kind: 'TEACHING',
      title: 'ACD Student Monitor',
      place: 'UERGS',
      line: 'One-on-one academic support for students with disabilities across every subject of the Computer Engineering course, working with faculty on accessibility.',
    },
    {
      side: 'right',
      glyph: '□',
      date: 'FEB 2026 – NOW',
      kind: 'WORK',
      title: 'Fullstack Developer & AI Engineer',
      place: 'Infinilabs · intern',
      line: 'Full-stack features in Laravel, React, Inertia.js and TypeScript, on PostgreSQL and Docker with Pest tests. Researched and presented internally on RAG, LLMs, SLMs and agent observability; met national and international clients.',
    },
    {
      side: 'left',
      glyph: '○',
      date: 'APR 2026 – NOW',
      kind: 'RESEARCH',
      title: 'Undergraduate research',
      place: 'UERGS · Iniciação Científica',
      line: 'GPU-accelerated diagnosis from medical images, in C++ and CUDA. It started with pneumonia in chest X-rays; the next pathology is still open.',
    },
    {
      side: 'left',
      glyph: '✦',
      date: 'NOV 2026',
      kind: 'MILESTONE',
      title: '2nd place — UERGS Hackathon',
      place: 'UERGS',
      line: 'Back on the podium two years after placing 3rd as a freshman — one step higher.',
    },
  ] satisfies TimelineStep[],
  next: {
    dots: '· · ·',
    label: '2027 · NEXT',
    headline: 'The path continues.',
    subline:
      'Fullstack products and AI systems — and the GPU-level engineering underneath them.',
  },
};

export const artifacts = {
  id: 'artifacts',
  camp: 'CAMP III · 3,200 M',
  heading: 'Artifacts found on the way',
  items: [
    {
      numeral: 'I',
      kind: 'RESEARCH',
      status: 'IN PROGRESS',
      figure: '3.1×',
      caption: 'faster than the PyTorch baseline',
      title: 'GPU Medical Imaging Engine',
      stack: 'C++17 · CUDA · LibTorch · OpenCV',
      description:
        'A native inference engine for diagnosis from medical images. Custom CUDA kernels for CLAHE and bilateral filtering feed a ResNet-18, cutting latency from 13.4 ms to 4.3 ms per image — 232 images per second on a laptop GPU.',
      href: 'https://github.com/nickevangelista',
      linkLabel: 'SOURCE ON GITHUB ↗',
    },
    {
      numeral: 'II',
      kind: 'OPEN SOURCE',
      status: 'SHIPPED',
      figure: '3 → 1',
      caption: 'agents in, one elected answer out',
      title: 'AI Council',
      stack: 'Go · goroutines · multi-agent',
      description:
        'A CLI that sends one prompt to Gemini, GitHub Copilot and Kiro in parallel, then has every agent anonymously score each answer on accuracy, clarity, completeness, practicality and concision to elect the best one.',
      href: 'https://github.com/nickevangelista',
      linkLabel: 'SOURCE ON GITHUB ↗',
    },
    {
      numeral: 'III',
      kind: 'HARDWARE',
      status: 'SHIPPED',
      figure: '1 cycle',
      caption: 'store and add, fused',
      title: '32-bit MIPS Processor',
      stack: 'VHDL · Vivado',
      description:
        'A simplified MIPS architecture extended with SADD, a new instruction that fuses a memory store and an addition into a single cycle, cutting instruction count on common memory-arithmetic patterns.',
      href: 'https://github.com/nickevangelista',
      linkLabel: 'SOURCE ON GITHUB ↗',
    },
  ] satisfies Artifact[],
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
