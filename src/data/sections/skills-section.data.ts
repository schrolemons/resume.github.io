import type { SkillsSection } from '@/types/sections/skills-section.types';
import type { ReadonlyDeep } from 'type-fest';
import { c, python, react, c2, GO } from '../helpers/skills';

const skillsSectionData = {
  config: {
    title: 'Skills',
    slug: 'skills',
    icon: 'fa6-solid:bars-progress',
    visible: true,
  },
  description:
    'I use C++ and Python for algorithm contests. On LLM-assisted projects, I define the requirements, design the solution, review the generated code and test the features myself.',
  skillSets: [
    {
      title: 'Programming',
      skills: [
        c({
          level: 5,
          description: 'Competitive programming, STL, data structures, search and algorithm optimisation.',
        }),
        python({
          level: 3,
          description: 'Algorithm design and competitive programming, including the Lan Qiao Cup.',
        }),
        GO({
          level: 1,
          description: 'Basic Go syntax and project structure, including the basics of Kitex.',
        }),
        c2({
          level: 1,
          description: 'Scene setup and gameplay programming in Unity.',
        }),
      ],
    },
    {
      title: 'Tools and frameworks',
      skills: [
        { name: 'STL' },
        { name: 'Kitex', description: 'Basic usage and project structure.' },
        { name: 'Node.js', icon: 'fa6-brands:node-js' },
        react({ name: 'React' }),
        { name: 'Redis' },
        { name: 'Upstash Vector' },
        { name: 'Unity', icon: 'fa6-brands:unity' },
      ],
    },
    {
      title: 'Languages and scores',
      skills: [
        { icon: 'circle-flags:cn', name: 'Chinese - Native' },
        { icon: 'circle-flags:us', name: 'English - CET-6 540' },
        { name: 'CCF-CSP - 415/500', description: 'Top 0.6% nationally.' },
        { name: 'Codeforces - 1500+' },
      ],
    },
  ],
} as const satisfies ReadonlyDeep<SkillsSection>;

export default skillsSectionData;
