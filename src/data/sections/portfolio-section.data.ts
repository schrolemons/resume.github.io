import type { PortfolioSection } from '@/types/sections/portfolio-section.types';
import type { ReadonlyDeep } from 'type-fest';
import { github, website } from '../helpers/links';
import { astro, c, c2, css, html, react } from '../helpers/skills';

const repository = (name: string) => {
  const url = `https://github.com/schrolemons/${name}`;
  return {
    links: [github({ url })],
    pdfDetails: [{ label: 'GitHub', value: `schrolemons/${name}`, url }],
  };
};

const javascript = { name: 'JavaScript', icon: 'fa6-brands:js' } as const;
const harness = { name: 'DeepSeek Harness' };
const assisted = { label: 'Development', value: 'LLM-assisted' };

const portfolioSectionData = {
  config: {
    title: 'Projects & Websites',
    slug: 'projects',
    icon: 'fa6-solid:rocket',
    visible: true,
    screenshots: {
      title: 'Screenshots',
      icon: 'fa6-solid:images',
    },
  },
  projects: [
    {
      name: 'QQ-Bridge Agent Framework',
      dates: [new Date(2026, 9), null],
      details: [{ label: 'Role', value: 'Personal project, framework design' }, assisted],
      description:
        '&emsp;&emsp;I designed a seven-layer framework for a QQ bot. A scheduler coordinates messages, quoted replies and reminders, using message IDs and delivery receipts to avoid missed or duplicate replies. I can inspect each model request and set a budget for each stage. A feedback queue lets the bot check its work, apply fixes and verify the results.',
      tagsList: {
        title: 'Technologies',
        tags: [{ name: 'Node.js', icon: 'fa6-brands:node-js' }, { name: 'MCP' }, harness],
      },
      ...repository('chat-harness-7-2-lays-for-a-AI-bot'),
    },
    {
      name: 'SCHNIE Q&A with Vector Search (RAG)',
      image: import('@/assets/logos/schnie.jpg'),
      dates: [new Date(2026, 8), null],
      details: [{ label: 'Source', value: 'Markdown documents' }, assisted],
      description:
        '&emsp;&emsp;I split Markdown files by heading and paragraph. For each question, the system retrieves relevant passages and their neighbours, then streams the answer with citations. Redis limits concurrent requests. A signed webhook triggers a workflow that compares content hashes and reindexes only the changed passages.',
      tagsList: {
        title: 'Technologies',
        tags: [
          react({ name: 'React' }),
          { name: 'Vercel' },
          { name: 'Upstash Vector' },
          { name: 'Redis' },
          { name: 'SSE' },
        ],
      },
      ...repository('schnie-rag'),
    },
    {
      name: 'DeepSeek Harness Knowledge Base Plugin',
      dates: [new Date(2026, 9)],
      details: [{ label: 'Host', value: 'DeepSeek Harness' }, assisted],
      description:
        '&emsp;&emsp;I used session hooks to pass retrieved passages to the model already in use. The plugin checks the order of citations and displays a source card for each reference. Readers can expand a summary, open the original text or revisit the cards after refreshing the page.',
      tagsList: {
        title: 'Technologies',
        tags: [javascript, react({ name: 'React' }), { name: 'Cordis' }, harness],
      },
      ...repository('schnie-harness-plugin'),
    },
    {
      name: 'Unity 3D_FPS',
      image: import('@/assets/logos/unity.png'),
      dates: [new Date(2025, 1)],
      details: [
        { label: 'Course', value: 'Practical training at Jilin University' },
        { label: 'Tools', value: ['Unity', 'Visual Studio 2022'] },
      ],
      description:
        '&emsp;&emsp;For a practical course at Jilin University, I built the scenes and wrote the gameplay code for a small first-person shooter in Unity.',
      tagsList: { title: 'Technologies', tags: [c2(), { name: 'Unity', icon: 'fa6-brands:unity' }] },
      ...repository('3D_FPS'),
    },
    {
      name: 'Chinese Standard Mahjong Bot',
      dates: [new Date(2024, 3), new Date(2024, 4)],
      details: [
        { label: 'Course', value: 'Data Structures' },
        { label: 'Team', value: '2 members' },
      ],
      description:
        '&emsp;&emsp;For our data structures course, I designed and tested a Botzone strategy for Chinese Standard Mahjong. The bot searches possible hands, prunes branches and uses a heuristic to score its next moves.',
      tagsList: { title: 'Technologies', tags: [c(), { name: 'Botzone' }] },
      ...repository('mahjong-bot'),
    },
    {
      name: 'Hexo Blog',
      image: import('@/assets/logos/hexo.jpg'),
      dates: [new Date(2024, 8), null],
      details: [
        { label: 'Themes', value: ['Butterfly', 'NexT', 'VSC4T'] },
        { label: 'Tools', value: ['Hexo', 'npm', 'GitHub', 'Vercel'] },
      ],
      pdfDetails: [{ label: 'Website', value: 'zero.sch-nie.com', url: 'https://zero.sch-nie.com' }],
      screenshots: [
        { src: import('@/assets/portfolio/world.png'), alt: 'world.sch-nie.com' },
        { src: import('@/assets/portfolio/blog.png'), alt: 'blog.sch-nie.com' },
      ],
      description:
        '&emsp;&emsp;I keep three sites for different parts of my life. The main site ties together my study notes and the fictional worlds I write about.',
      tagsList: { title: 'Technologies', tags: [javascript, css(), html()] },
      links: [github({ url: 'https://github.com/schrolemons/' }), website({ url: 'https://zero.sch-nie.com' })],
    },
    {
      name: 'Astro CV',
      image: import('@/assets/logos/astro.png'),
      dates: [new Date(2025, 9), null],
      details: [
        { label: 'Theme', value: 'DevsCard' },
        { label: 'Tools', value: ['Astro', 'npm', 'GitHub', 'Vercel'] },
      ],
      description:
        '&emsp;&emsp;This is the CV you are reading. A class can hold a pointer to itself, and a CV can link to its own source code.',
      tagsList: { title: 'Technologies', tags: [astro(), html()] },
      pdfDetails: repository('resume').pdfDetails,
      links: [...repository('resume').links, website({ url: 'https://resume.sch-nie.com' })],
    },
  ],
} as const satisfies ReadonlyDeep<PortfolioSection>;

export default portfolioSectionData;
