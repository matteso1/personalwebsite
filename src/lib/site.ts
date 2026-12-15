// Single source of truth for site-wide constants: identity, nav, links,
// external writing, and the schema.org Person graph. Keep every field
// aligned with what the pages actually show.

export const SITE = {
  name: 'Nils Matteson',
  url: 'https://nilsmatteson.com',
  title: 'Nils Matteson',
  tagline: 'Inference engineering, and understanding where the time goes.',
  description:
    'Nils Matteson is a Member of Technical Staff at Inferact working on vLLM startup performance, GPU checkpoint/restore, model loading, and reusable engine state. Based in San Jose.',
  email: 'nilsmatteson@icloud.com',
  ogImage: '/og.png',
} as const;

export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/about' },
] as const;

export const LINKS = {
  github: 'https://github.com/matteso1',
  linkedin: 'https://www.linkedin.com/in/nilsmatteson',
  email: `mailto:${SITE.email}`,
  resume: '/resume.pdf',
  rss: '/rss.xml',
} as const;

export const EXTERNAL_WRITING = [
  {
    title: 'vLLM Sleep Now Gives the Trainer the Whole GPU, Leaving Just 3 MiB',
    href: 'https://vllm.ai/blog/2026-12-07-sleep-whole-gpu',
    date: '2026-12-07',
    venue: 'vLLM Blog (co-authored)',
    shortcut: 'sleep-whole-gpu.url',
    description:
      'Checkpoint sleep down to 3 MiB/GPU with 4-7 s wakes on GB300, including MiniMax-M3.1-Flash TP4.',
  },
  {
    title: 'Reducing vLLM startup time with one uv flag',
    href: 'https://vllm.ai/blog/2026-09-22-python-bytecode-startup',
    date: '2026-09-22',
    venue: 'vLLM Blog',
    shortcut: 'python-bytecode-startup.url',
    description:
      'Precompiling Python bytecode during container image builds saved ~18 s per H100 start.',
  },
] as const;

// One canonical Person node, referenced site-wide by @id.
export const PERSON_ID = `${SITE.url}/#person`;

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Nils Matteson',
    givenName: 'Nils',
    familyName: 'Matteson',
    url: `${SITE.url}/`,
    image: `${SITE.url}${SITE.ogImage}`,
    email: `mailto:${SITE.email}`,
    jobTitle: 'Member of Technical Staff, Inference',
    description: SITE.tagline,
    worksFor: {
      '@type': 'Organization',
      name: 'Inferact',
      url: 'https://inferact.ai',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'University of Wisconsin-Madison',
        sameAs: 'https://www.wisc.edu/',
      },
    ],
    knowsAbout: [
      'LLM inference infrastructure',
      'GPU / CUDA programming',
      'Distributed systems',
      'Machine learning infrastructure',
      'Rust',
      'Model loading',
      'Inference startup performance',
      'GPU checkpoint and restore',
      'GPU memory and caching',
      'vLLM',
      'FlashInfer',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Jose',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    sameAs: [
      'https://github.com/matteso1',
      'https://www.linkedin.com/in/nilsmatteson',
    ],
  };
}
