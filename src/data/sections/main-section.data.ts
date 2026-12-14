import type { MainSection } from '@/types/sections/main-section.types';
import type { ReadonlyDeep } from 'type-fest';
import config from '../config';
import { bilibili, github, steam } from '../helpers/links';

const mainSectionData = {
  config: {
    icon: 'fa6-solid:user',
    title: 'Profile',
    slug: 'profile',
    visible: true,
  },
  image: import('@/assets/my-image.jpg'),
  fullName: 'Lemons Schro',
  role: 'Pure World Explorer',
  details: [
    { label: 'WeChat', value: 'schrolemons' },
    { label: 'Email', value: 'schrolemons@foxmail.com' },
    { label: 'Hometown', value: 'Hunan, China' },
    { label: 'Now', value: 'Anhui, China' },
  ],
  pdfDetails: [
    { label: 'WeChat', value: 'schrolemons' },
    { label: 'Email', value: 'schrolemons@foxmail.com' },
    { label: 'GitHub', value: 'schrolemons', url: 'https://github.com/schrolemons' },
    { label: 'Website', value: 'resume.sch-nie.com', url: 'https://resume.sch-nie.com', fullRow: true },
  ],
  description: `&emsp;&emsp;Welcome to my personal page! ${config.meta.description}`,
  tags: [{ name: 'ACM "Amateur"' }, { name: 'Lover of fictional worlds' }, { name: 'Continuous balanced learner' }],
  action: {
    label: 'Download CV',
    url: '/cv.pdf',
    downloadedFileName: 'CV-Schro_Lemons.pdf',
  },
  links: [
    bilibili({ url: 'https://space.bilibili.com/437533062' }),
    github({ url: 'https://github.com/schrolemons' }),
    steam({ url: 'https://steamcommunity.com/profiles/76561199550506404/' }),
  ],
} as const satisfies ReadonlyDeep<MainSection>;

export default mainSectionData;
