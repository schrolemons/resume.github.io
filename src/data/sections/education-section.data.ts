import type { EducationSection } from '@/types/sections/education-section.types';
import type { ReadonlyDeep } from 'type-fest';
import { website } from '../helpers/links';

const educationSectionData = {
  config: {
    title: 'Education',
    slug: 'education',
    icon: 'fa6-solid:graduation-cap',
    visible: true,
  },
  diplomas: [
    {
      title: 'University of Science and Technology of China',
      institution: "Master's student in Computer Science and Technology",
      image: import('@/assets/logos/ustc.jpg'),
      dates: [new Date(2026, 8), null],
      description: 'Intelligent Networks and Systems Laboratory (INT Lab)',
      links: [website({ url: 'https://www.ustc.edu.cn/' })],
    },
    {
      title: 'Jilin University',
      institution: "Bachelor's degree in Cyberspace Security",
      image: import('@/assets/logos/jlu.jpg'),
      dates: [new Date(2022, 8), new Date(2026, 5)],
      description:
        'Ranked 3rd out of 102. First-Class Scholarship, Outstanding Student, Outstanding Graduate and the Academic Science and Technology Award.',
      links: [website({ url: 'https://www.jlu.edu.cn/' })],
    },
  ],
} as const satisfies ReadonlyDeep<EducationSection>;

export default educationSectionData;
