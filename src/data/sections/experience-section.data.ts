import type { ExperienceSection } from '@/types/sections/experience-section.types';
import type { ReadonlyDeep } from 'type-fest';
import { website } from '../helpers/links';
import { c, code, users, person, python } from '../helpers/skills';

const experienceSectionData = {
  config: {
    title: 'Competitions & Awards',
    slug: 'experience',
    icon: 'fa6-solid:suitcase',
    visible: true,
  },
  jobs: [
    {
      role: '49th ICPC China Kunming National Invitational',
      company: 'National Gold Medal',
      image: import('@/assets/logos/acm-icpc.png'),
      dates: [new Date(2024, 4)],
      description:
        'Kunming was where I got my start in competitive programming. The contest taught me to work with my teammates to analyse problems, design algorithms and write code under time pressure.',
      tagsList: { title: 'Tags', tags: [c(), code(), users()] },
      links: [website({ url: 'https://icpc.global/' })],
    },
    {
      role: '17th Lan Qiao Cup · Python, University Group A',
      company: 'National First Prize',
      image: import('@/assets/logos/lanqiao.png'),
      dates: [new Date(2026, 5)],
      description: '',
      tagsList: { title: 'Tags', tags: [python(), code(), person()] },
      links: [website({ url: 'https://dasai.lanqiao.cn/' })],
    },
    {
      role: 'RAICOM · Programming Skills',
      company: 'National First Prize',
      image: import('@/assets/logos/raicom.png'),
      dates: [new Date(2025, 7)],
      description: '',
      tagsList: { title: 'Tags', tags: [c(), code(), person()] },
      links: [website({ url: 'https://www.raicom.com.cn/' })],
    },
    {
      role: '16th Lan Qiao Cup · C/C++, University Group A',
      company: 'National Second Prize',
      image: import('@/assets/logos/lanqiao.png'),
      dates: [new Date(2025, 5)],
      description:
        'With the solutions judged after the contest, I had to find the edge cases and check my code before submitting it.',
      tagsList: { title: 'Tags', tags: [c(), code(), person()] },
      links: [website({ url: 'https://dasai.lanqiao.cn/' })],
    },
    {
      role: '15th Chinese Mathematics Competitions · Non-Mathematics Group A',
      company: 'Provincial First Prize',
      dates: [new Date(2023, 11)],
      description: '',
      tagsList: { title: 'Tags', tags: [{ name: 'Mathematics', icon: 'fa6-solid:calculator' }, person()] },
      links: [],
    },
    {
      role: 'CCF Collegiate Computer Systems & Programming Contest',
      company: 'National Bronze Medal',
      image: import('@/assets/logos/ccf.png'),
      dates: [new Date(2025, 9)],
      description: '',
      tagsList: { title: 'Tags', tags: [c(), code(), person()] },
      links: [website({ url: 'https://www.ccf.org.cn/Focus/2025-10-17/849883.shtml' })],
    },
    {
      role: 'China Collegiate Computing Contest · Group Programming Ladder Tournament',
      company: 'National Third Prize',
      image: import('@/assets/logos/gplt.png'),
      dates: [new Date(2025, 3)],
      description: '',
      tagsList: { title: 'Tags', tags: [c(), code(), person(), users()] },
      links: [website({ url: 'https://gplt.patest.cn/regulation' })],
    },
    {
      role: 'CCF China Computer Application Technology Competition',
      company: 'National Third Prize',
      image: import('@/assets/logos/cat.png'),
      dates: [new Date(2025, 7)],
      description: '',
      tagsList: { title: 'Tags', tags: [c(), code(), users()] },
      links: [website({ url: 'https://cat.ccf.org.cn/' })],
    },
    {
      role: 'China Musicians Association',
      company: 'Grade 10 Piano Certificate',
      image: import('@/assets/logos/music.png'),
      dates: [new Date(2015, 7)],
      description:
        'I started playing the piano in kindergarten. In middle school I played Marche Militaire and the Carmen Overture as duets. In high school I performed Clouds Chasing the Moon as a solo.',
      tagsList: { title: 'Tags', tags: [{ name: 'Piano', icon: 'fa6-solid:music' }] },
      links: [website({ url: 'https://chnmusic.org.cn/' })],
    },
  ],
} as const satisfies ReadonlyDeep<ExperienceSection>;

export default experienceSectionData;
