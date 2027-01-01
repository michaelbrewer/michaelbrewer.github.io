import type { ImageMetadata } from 'astro';

import keenruleImg from '../assets/projects/keenrule.png';
import elsewhenGlobeImg from '../assets/projects/elsewhen-mac.png';
import elsewhenListImg from '../assets/projects/elsewhen-mac-list.png';
import trippyImg from '../assets/projects/trippy-visualizer.jpg';
import mdPreviewerImg from '../assets/projects/md-previewer.png';
import mdPreviewerWindowsImg from '../assets/projects/md-previewer-windows.png';
import multiClipImg from '../assets/projects/multi-clip.png';
import trackTapImg from '../assets/projects/tracktap.png';

export type ProjectCategory = 'ai' | 'macos' | 'windows' | 'cloud';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: 'github' | 'linkedin' | 'x';
}

export interface WorkPillar {
  title: string;
  summary: string;
}

export interface WorkExperience {
  company: string;
  url: string;
  urlLabel: string;
  period: string;
  domain: string;
  badges?: string[];
  role: string;
  summary: string;
  pillars: WorkPillar[];
  stack: string[];
}

export interface CoderContributionArea {
  repo: string;
  counts: string;
  href: string;
  summary: string;
}

export interface Recommendation {
  quote: string;
  author: string;
  title: string;
  relationship: string;
  date: string;
  featured?: boolean;
}

export interface VisualProject {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  platform: string;
  stack: string[];
  version?: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  image: ImageMetadata;
  secondaryImage?: ImageMetadata;
  imageAlt: string;
  imageLayout: 'banner' | 'dual-popover' | 'window';
}

export interface CompactProject {
  name: string;
  description: string;
  categories: ProjectCategory[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface CareerProject {
  name: string;
  period: string;
  context: string;
  description: string;
  stack: string[];
}

export interface AdvisoryTrack {
  label: string;
  title: string;
  summary: string;
  fit: string;
  tags: string[];
}

export interface WritingItem {
  title: string;
  description: string;
  href: string;
  dateLabel: string;
  tag: string;
  external?: boolean;
}

export const SITE = {
  name: 'Michael Brewer',
  role: 'Platform Architect & Applied AI Engineer',
  location: 'San Diego, CA',
  url: 'https://michaelbrewer.github.io',
  headline: 'Scaling developer platforms, cloud dev environments, and reliable AI systems.',
  bio: 'Pragmatic architect, founding-stage engineer, and Applied AI builder in San Diego. Scaled Coder to 3,500+ enterprise developers on Fiserv’s Internal Developer Platform, contributed 36 merged PRs upstream to Coder, helped build Gyft from early startup through acquisition, and now partner with startups on Applied AI and deterministic agent guardrails.',
} as const;

export const SOCIALS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@michaelbrewer',
    href: 'https://github.com/michaelbrewer',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/brewermike',
    href: 'https://www.linkedin.com/in/brewermike/',
    icon: 'linkedin',
  },
  {
    label: 'X',
    handle: '@mikepb78',
    href: 'https://x.com/mikepb78',
    icon: 'x',
  },
];

export const FOCUS_AREAS = [
  {
    label: '01 · Platform Scale',
    metric: '3,500+',
    title: 'Enterprise Devs on Coder',
    detail:
      'Scaled Coder & Fiserv’s Internal Developer Platform as VP / Architecture Fellow (Top ~100 of 18,000 Expert Engineer).',
  },
  {
    label: '02 · Upstream OSS',
    metric: '36 PRs',
    title: 'Merged into Coder',
    detail:
      'Direct upstream contributions across Coder core server/CLI, offline module registry & proxy-safe envbuilder.',
  },
  {
    label: '03 · Applied AI',
    metric: '0 Tokens',
    title: 'Evals & Agent Guardrails',
    detail:
      'Shipped production LLM eval suites & Braintrust CI gates (Clara) and built sub-second Rust guardrails (Keenrule).',
  },
  {
    label: '04 · 0-to-1 Builder',
    metric: '0 → Exit',
    title: 'Founding & Advisory',
    detail:
      'Sole iOS developer and Head of Engineering at Gyft through acquisition; now partnering with startups on architecture & AI.',
  },
] as const;

export const CONTACT = {
  status: 'Open to Principal/Staff Roles & Advisory',
  heading: 'Work With Me',
  summary:
    'Independent since Oct 2026—building Keenrule, partnering with early-stage founders on Applied AI and 0-to-1 product engineering, and open to Principal/Staff Platform Engineering, Developer Experience (Coder), or hands-on advisory engagements.',
  // Swap primaryHref to mailto: or a Cal.com/Calendly booking link anytime.
  primaryLabel: 'Message on LinkedIn',
  primaryHref: 'https://www.linkedin.com/in/brewermike/',
  secondaryLabel: 'DM on X (@mikepb78)',
  secondaryHref: 'https://x.com/mikepb78',
} as const;

export const ADVISORY_TRACKS: AdvisoryTrack[] = [
  {
    label: '01 · Cloud Dev Environments & IDP',
    title: 'Coder & Enterprise Developer Platforms',
    summary:
      'Taking Coder from pilot to thousands of developers: air-gapped & proxy-restricted templates, self-service Terraform platform products, workspace observability, and AI SDLC harnesses.',
    fit: 'Best for DevEx / CDE vendors (Coder) & enterprise platform teams',
    tags: ['Coder', 'Terraform', 'IDP', 'Air-Gapped', 'AI SDLC'],
  },
  {
    label: '02 · Applied AI Engineering',
    title: 'Production LLM Evals & Agent Guardrails',
    summary:
      'Replacing vibe-based prompt tweaks with automated eval harnesses, Braintrust/CI release gates, and deterministic zero-token static guardrails so teams ship AI features daily without regressions.',
    fit: 'Best for AI-native & regulated startups (FinTech, HealthTech)',
    tags: ['LLM Evals', 'Braintrust', 'Prompt CI', 'Keenrule', 'Rust'],
  },
  {
    label: '03 · Fractional & Startup Consulting',
    title: '0-to-1 Architecture & Technical Execution',
    summary:
      'Hands-on founding-stage partner for shipping mobile/web/cloud MVPs, untangling thorny architecture constraints, and designing practical engineering hiring loops with real scorecards.',
    fit: 'Best for seed/Series A founders & community-driven products',
    tags: ['0-to-1 MVP', 'Cloud / AWS', 'Mobile', 'Hiring Loops'],
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Clara',
    url: 'https://askclara.com',
    urlLabel: 'askclara.com',
    period: 'Jul 2026 – Oct 2026 · Applied AI & Startups',
    domain: 'AI-Native Healthcare',
    role: 'Applied AI Engineer',
    summary:
      'Partnering with early-stage teams on production Applied AI—at Clara, engineered the LLM evaluation architecture, automated prompt release pipelines, and hiring foundations behind their patient-facing clinical assistant.',
    pillars: [
      {
        title: 'Patient-Facing AI Evaluation System',
        summary:
          'Built an automated LLM eval suite grading clinical triage, safety, and response quality—wired into CI to block regressions before patient exposure.',
      },
      {
        title: 'Braintrust Migration & Prompt CI Gates',
        summary:
          'Transitioned production AI prompts from Langfuse to Braintrust with automated registry sync and CI approval gates, enabling daily auto-deploys from main.',
      },
      {
        title: 'Engineering Hiring & Startup Execution',
        summary:
          'Led end-to-end engineering hiring across key roles, designing practical screening kits and structured scorecards while shipping fast in a regulated HIPAA environment.',
      },
    ],
    stack: ['LLM Evals', 'Braintrust', 'Prompt Ops', 'Python', 'Django', 'CI/CD', 'HIPAA'],
  },
  {
    company: 'Fiserv',
    url: 'https://www.fiserv.com',
    urlLabel: 'fiserv.com',
    period: 'Oct 2021 – Sep 2026 · 5 yrs',
    domain: 'Enterprise FinTech',
    badges: ['Expert Engineer · Top ~100 of 18,000', '3,500+ Coder Users'],
    role: 'VP / Architecture Fellow',
    summary:
      'Enterprise architect and hands-on platform leader building Fiserv’s Internal Developer Platform (IDP), scaling Coder cloud development environments to 3,500+ developers, and laying the foundations for an AI-assisted enterprise SDLC.',
    pillars: [
      {
        title: 'Scaling Coder to 3,500+ Enterprise Developers',
        summary:
          'Architected and scaled Coder cloud development environments across Fiserv’s IDP—cutting local iteration from minutes/hours to seconds and building reusable AI harnesses that form core elements of Fiserv’s AI SDLC.',
      },
      {
        title: 'Internal Developer Platform & IaC Products',
        summary:
          'Spearheaded the shift of Platform Engineering to self-service, Infrastructure-as-Code consumable platform products and end-to-end DevOps/release automation for speed, quality, and cost efficiency.',
      },
      {
        title: 'Enterprise Architecture & Expert Engineer',
        summary:
          'Earned Fiserv’s Expert Engineer distinction (~100 of 18,000 technologists) for technical mastery, business impact, and engineering mentorship as co-organizer of Fiserv’s Technology Evangelists (FiTE).',
      },
    ],
    stack: ['Coder', 'Internal Developer Platform', 'Terraform', 'Rust', 'AWS', 'AI SDLC', 'DevOps'],
  },
];

export const CODER_OPEN_SOURCE = {
  heading: 'Coder Upstream Open Source',
  badge: '36 Merged PRs · 3 Open · 4 Repos',
  summary:
    'Beyond scaling Coder to 3,500+ internal developers at Fiserv, I contribute directly upstream across Coder’s core server/CLI, official module registry, and envbuilder—focusing on enterprise air-gapped workflows, security, and agent diagnostics.',
  allPrsUrl: 'https://github.com/coder/coder/pulls?q=is%3Apr+author%3Amichaelbrewer',
  modulesPrsUrl: 'https://github.com/coder/modules/pulls?q=is%3Apr+author%3Amichaelbrewer',
  areas: [
    {
      repo: 'coder/modules & coder/registry',
      counts: '20 merged · 1 open',
      href: 'https://github.com/coder/modules/pulls?q=is%3Apr+author%3Amichaelbrewer',
      summary:
        'Offline & cached code-server/VS Code Web extension installs (.vscode/extensions.json, extensions_dir), JetBrains Rider support, GitHub/GitLab tree clone URLs, parameter/app ordering, and jq-free python3 fallback (#1389).',
    },
    {
      repo: 'coder/coder',
      counts: '15 merged · 2 open',
      href: 'https://github.com/coder/coder/pulls?q=is%3Apr+author%3Amichaelbrewer',
      summary:
        'Login token masking (#12948), optional external auth handling in CLI (#13368), install.sh --version fix (#12873), systemd workspace proxy docs (#12810), plus open PRs for pre-connection agent bootstrap diagnostics (#33341) and live autostop TTL updates (#33339).',
    },
    {
      repo: 'coder/envbuilder',
      counts: '1 merged',
      href: 'https://github.com/coder/envbuilder/pull/106',
      summary:
        'Added Git HTTP proxy configuration options (#106) so enterprise devcontainer image builds work cleanly inside proxy-restricted corporate networks.',
    },
  ] satisfies CoderContributionArea[],
} as const;

export const CLOUD_COMMUNITY = [
  {
    title: 'Gyft',
    role: 'Founding Engineering',
    href: 'https://www.linkedin.com/in/brewermike/',
    detail:
      'Founding-stage builder, sole iOS developer, and Head of Engineering (2012–2021) scaling the mobile gift card platform through acquisition.',
  },
  {
    title: 'Solutions Consulting',
    role: 'Solutions Architect',
    href: 'https://www.linkedin.com/in/brewermike/',
    detail:
      'Client-facing architecture across 9 Knots, CPA Global, Atlantis Forge & ChessCube—translating complex business problems into pragmatic systems.',
  },
  {
    title: 'AWS Lambda Events',
    role: 'Maintainer',
    href: 'https://michaelbrewer.github.io/aws-lambda-events/',
    detail: 'Request/response schemas and quickstart generator for AWS Lambda event sources.',
  },
  {
    title: 'AWS Powertools & CDK',
    role: 'OSS & Community',
    href: 'https://github.com/awslabs/aws-lambda-powertools-python',
    detail: 'Contributor to AWS Lambda Powertools Python & AWS CDK; AWS Community Builder.',
  },
] as const;

export const RECOMMENDATIONS: Recommendation[] = [
  {
    featured: true,
    quote:
      'Michael is a hands-on Software and Cloud Engineer, and he designs systems to meet needed outcomes, and does so rapidly. He is exactly who companies want in their stable to accelerate all of their developers by 10x, instead of just hiring lone 10x engineers. With our coder.com Cloud Dev Environment, he enabled developers to move off workstations to a scale-out solution where local iteration went from minutes/hours to seconds, and created AI harnesses now forming base elements of our AI SDLC.',
    author: 'Jay Moran',
    title: 'SVP & Distinguished Engineer, Platform Engineering · Fiserv',
    relationship: 'Managed Michael directly',
    date: 'Oct 2026',
  },
  {
    quote:
      'Michael is a talented software architect with the ability to understand and solve complex problems. He understands both business and technical challenges quickly and works well in a team.',
    author: 'Jacques Ophoff',
    title: 'Professor of Cybersecurity & Resilience · Abertay University',
    relationship: 'Worked on the same team',
    date: 'Oct 2016',
  },
  {
    quote:
      'A gifted software architect, developer, and all-round IT consultant. He covers the spectrum from direct interaction with end-users to dealing with the most abstract software engineering challenges.',
    author: 'Bertus Dispa',
    title: 'Founder & Senior Architect · 9 Knots',
    relationship: 'Worked on the same team',
    date: 'Mar 2011',
  },
  {
    quote:
      'What stood out most while working with Michael is his way of taking the biggest task and breaking it into small tasks to make the overall solution simple—strong leadership and technical skills.',
    author: 'Gideon Snyman',
    title: 'Mobile Team Leader · Santam',
    relationship: 'Senior colleague',
    date: 'Feb 2011',
  },
];

export const FLAGSHIP_PROJECT = {
  slug: 'keenrule',
  name: 'Keenrule',
  tagline: 'Your coding agent writes fast. Keenrule watches its hands.',
  description:
    'Deterministic local Rust guardrails (~100 ms, 0 LLM tokens, zero runtime dependencies) across the full AI coding lifecycle. Blocks destructive commands pre-tool, grades repo readiness, catches deleted/skipped tests, secrets, AI slop, and policy tampering, and emits actionable Agent Fix Prompts.',
  version: 'v0.6.0',
  categories: ['ai'] as ProjectCategory[],
  highlights: [
    '24 built-in rules (KEEN001–KEEN018, KEEN020–KEEN025) + 17 SARIF/JSON plugins across 16 languages, CI/CD, Docker & K8s',
    '4-stage lifecycle: pre-tool destructive command blocks, Tier 0–3 readiness grading, tamper detection & cross-model review prompts',
    'Native MCP server, LSP diagnostics, SARIF 2.1.0, offline HTML dashboards & hooks for Claude, Cursor, Codex, Gemini, Copilot & Grok',
  ],
  stack: ['Rust', 'MCP', 'LSP', 'SARIF', 'Agent Hooks'],
  liveUrl: 'https://michaelbrewer.github.io/keenrule/',
  repoUrl: 'https://github.com/michaelbrewer/keenrule',
  image: keenruleImg,
  imageAlt: 'Keenrule — We watch your agent’s hands. Sub-second Rust guardrails preview banner',
};

export const VISUAL_PROJECTS: VisualProject[] = [
  {
    slug: 'elsewhen-mac',
    name: 'Elsewhen for macOS',
    tagline: 'Menu bar world clock, current location & spinnable 3D globe.',
    description:
      'Native SwiftUI & AppKit world clock inspired by Omarchy Elsewhen, featuring always-available Current Location (distinct from Home), ±48h hourly weather scrubbing, 33,755 offline cities, pinned menu bar clocks, and a zoomable 3D globe with zero third-party dependencies.',
    category: 'macos',
    categories: ['macos'],
    platform: 'macOS 14+',
    stack: ['Swift', 'SwiftUI', 'AppKit'],
    version: 'v1.2.0',
    repoUrl: 'https://github.com/michaelbrewer/elsewhen-mac',
    image: elsewhenGlobeImg,
    secondaryImage: elsewhenListImg,
    imageAlt: 'Elsewhen for macOS menu bar world clock and 3D orthographic globe',
    imageLayout: 'dual-popover',
  },
  {
    slug: 'trippy-visualizer',
    name: 'Trippy Visualizer',
    tagline: 'Native macOS MilkDrop & GLSL music visualizer.',
    description:
      'Zero-driver Core Audio system tap with Accelerate vDSP drum/transient onset detection, libprojectM v4 integration, 34 original OpenGL 4.1 shaders (including infinite scrolling landscapes), and Layer 2 GPU blending.',
    category: 'macos',
    categories: ['macos'],
    platform: 'macOS',
    stack: ['Swift', 'GLSL', 'Core Audio', 'vDSP'],
    version: 'v1.4.0',
    repoUrl: 'https://github.com/michaelbrewer/trippy-visualizer',
    image: trippyImg,
    imageAlt: 'Trippy Visualizer rendering layered GLSL shaders on macOS',
    imageLayout: 'banner',
  },
  {
    slug: 'md-previewer',
    name: 'MD Previewer (macOS)',
    tagline: 'Offline Finder Quick Look for formatted Markdown & Mermaid.',
    description:
      'Turns Spacebar Quick Look in Finder into a GitHub-style document renderer with Mermaid diagrams, 35+ language syntax highlighting, collapsible TOC, and automatic Dark Mode—100% sandboxed and offline.',
    category: 'macos',
    categories: ['macos'],
    platform: 'macOS 14+',
    stack: ['Swift', 'Quick Look', 'Mermaid'],
    version: 'v1.0.1',
    repoUrl: 'https://github.com/michaelbrewer/md-previewer',
    image: mdPreviewerImg,
    imageAlt: 'MD Previewer macOS Quick Look rendering Markdown, Mermaid diagram, and code in Dark Mode',
    imageLayout: 'window',
  },
  {
    slug: 'md-previewer-windows',
    name: 'MD Previewer for Windows',
    tagline: 'Offline Windows 11 File Explorer Preview Pane extension.',
    description:
      'Native Rust COM Preview Handler powered by Edge WebView2 (x64 & ARM64) inside prevhost.exe isolation. Renders Markdown, Mermaid diagrams, local images, clickable relative .md links, and syntax-highlighted code in File Explorer without admin privileges.',
    category: 'windows',
    categories: ['windows'],
    platform: 'Windows 11',
    stack: ['Rust', 'WebView2', 'COM', 'ARM64/x64'],
    repoUrl: 'https://github.com/michaelbrewer/md-previewer-windows',
    image: mdPreviewerWindowsImg,
    imageAlt: 'MD Previewer for Windows rendering Markdown and Mermaid diagrams in File Explorer Preview Pane',
    imageLayout: 'window',
  },
  {
    slug: 'multi-clip',
    name: 'MultiClip',
    tagline: 'Native macOS clipboard manager & CLI with PII masking.',
    description:
      'Pure Swift clipboard history and mclip CLI backed by SQLite. Pastes plain text by default, saves copied screenshots to a browsable folder, and auto-masks credit cards, API keys, and tokens—zero Accessibility permissions.',
    category: 'macos',
    categories: ['macos', 'ai'],
    platform: 'macOS 14+',
    stack: ['Swift', 'SQLite', 'CLI', 'Privacy'],
    version: 'v1.0.0',
    repoUrl: 'https://github.com/michaelbrewer/multi-clip',
    image: multiClipImg,
    imageAlt: 'MultiClip macOS menu bar popover and mclip CLI interface',
    imageLayout: 'banner',
  },
  {
    slug: 'tracktap',
    name: 'TrackTap',
    tagline: 'Trackpad corner launchers & smooth edge sliders for Mac.',
    description:
      'Tiny offline Swift menu-bar utility turning the four corners of a Mac trackpad into double-tap app/media triggers and the left/right edges into haptic brightness and volume sliders with palm rejection.',
    category: 'macos',
    categories: ['macos'],
    platform: 'macOS',
    stack: ['Swift', 'AppKit', 'CoreAudio'],
    version: 'v0.1.1',
    repoUrl: 'https://github.com/michaelbrewer/tracktap',
    image: trackTapImg,
    imageAlt: 'TrackTap diagram showing corner double-tap zones and edge brightness/volume swipes',
    imageLayout: 'banner',
  },
];

export const COMPACT_PROJECTS: CompactProject[] = [
  {
    name: 'AWS Lambda Events',
    description:
      'Comprehensive request/response reference docs for AWS Lambda event sources plus a web-based SAM & Powertools project generator.',
    categories: ['cloud'],
    stack: ['AWS Lambda', 'MkDocs', 'JSON Schema'],
    repoUrl: 'https://github.com/michaelbrewer/aws-lambda-events',
    liveUrl: 'https://michaelbrewer.github.io/aws-lambda-events/',
    liveLabel: 'Live Docs',
  },
  {
    name: 'GCP Documentation MCP Server',
    description:
      'Model Context Protocol server exposing Google Cloud documentation directly to AI coding assistants and local agent workflows.',
    categories: ['ai', 'cloud'],
    stack: ['Python', 'MCP', 'GCP'],
    repoUrl: 'https://github.com/michaelbrewer/gcp-documentation-mcp-server',
  },
  {
    name: 'Cookiecutter AWS Lambda Powertools',
    description:
      'Project scaffolding templates for spinning up production-ready Python AWS Lambda services with Powertools observability baked in.',
    categories: ['cloud'],
    stack: ['Python', 'Cookiecutter', 'AWS'],
    repoUrl: 'https://github.com/michaelbrewer/cookiecutter-aws-lambda-powertools',
  },
];

export const CAREER_PROJECTS: CareerProject[] = [
  {
    name: 'Gyft',
    period: '2012 – 2021',
    context: 'Founding Engineering · Sole iOS Developer & Head of Engineering',
    description:
      'Mobile gift card platform for storing and sharing digital gift cards. Built the custom iPhone/iPod UI as sole iOS developer and scaled the web-services architecture, releases, and engineering team through acquisition.',
    stack: ['iOS', 'Java', 'Kotlin', 'Web Services'],
  },
  {
    name: 'Casemaster (zDX)',
    period: '2004 – 2017',
    context: '9 Knots Consulting · Solutions Architect',
    description:
      'Rapid application development framework powered by self-describing business objects—extended across enterprise client deployments and ported from VB6 to Java.',
    stack: ['Java', 'RAD Framework', 'Consulting'],
  },
  {
    name: 'PIMS',
    period: '2006 – 2009',
    context: 'Atlantis Forge · System Architect',
    description:
      'Performance Improvement Management System built on Lean and Toyota manufacturing principles—capturing production and quality data for OEE reporting, balanced scorecards, strategy mapping, and plan-to-action tracking.',
    stack: ['OEE', 'Lean Manufacturing', 'Scorecards'],
  },
  {
    name: 'CPA Direct',
    period: '2002 – 2003',
    context: 'CPA Global · Senior Java Developer',
    description:
      'Client self-service patent portal backed by a legacy 2,000-table AS400 DB2 database—engineered a code-generation tool to produce schema documentation and Hibernate mappings directly from Cool:2E models.',
    stack: ['Java', 'Hibernate', 'AS400 / DB2', 'Codegen'],
  },
];

export const WRITING_ITEMS: WritingItem[] = [
  {
    title: 'Scaling Coder to 3,500+ Enterprise Developers (and 36 Upstream PRs)',
    description:
      'Field notes from running Coder inside a regulated enterprise IDP: air-gapped VS Code extensions, proxy devcontainer builds, CLI hardening, and operational diagnostics.',
    href: '/writing/scaling-coder-and-upstream-prs.html',
    dateLabel: 'Jan 2027',
    tag: 'Coder & IDP',
    external: false,
  },
  {
    title: 'Zero-Token Guardrails for AI Coding Agents: Why I Built Keenrule',
    description:
      'Why policing LLMs with LLMs fails on mechanical invariants—and how a ~100 ms Rust binary enforces test integrity, pre-tool blocks, base-revision tamper detection, and cross-model review prompts.',
    href: '/writing/zero-token-guardrails-for-ai-agents.html',
    dateLabel: 'Jan 2027',
    tag: 'Applied AI',
    external: false,
  },
  {
    title: 'Keenrule — Documentation & Interactive Demo',
    description:
      '4-stage lifecycle guide, rule reference (KEEN001–KEEN025), pre-tool hooks, Tier 0–3 readiness grading, MCP/LSP setup, and interactive browser demo.',
    href: 'https://michaelbrewer.github.io/keenrule/',
    dateLabel: 'Live Docs',
    tag: 'AI Guardrails',
    external: true,
  },
  {
    title: 'AWS Lambda Event Documentation',
    description:
      'Event payloads, response contracts, and quickstart generator across API Gateway, AppSync, EventBridge, Function URLs, and more.',
    href: 'https://michaelbrewer.github.io/aws-lambda-events/',
    dateLabel: 'Reference',
    tag: 'AWS Serverless',
    external: true,
  },
  {
    title: 'Building AWS Lambdas in Python with AWS Lambda Powertools',
    description:
      'Step-by-step walkthrough adding structured logging, X-Ray tracing, CloudWatch metrics, event dataclasses, idempotency, validation, and SSM parameters.',
    href: '/2021/03/07/getting-started.html',
    dateLabel: 'Mar 2021',
    tag: 'Tutorial',
    external: false,
  },
];
