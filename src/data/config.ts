import type { Config } from '@/types/data';
import { enUS } from 'date-fns/locale';
import type { ReadonlyDeep } from 'type-fest';

const config = {
  i18n: {
    locale: enUS,
    dateFormat: 'MMMM yyyy',
    translations: {
      now: 'now',
    },
  },
  meta: {
    title: 'Lemons Schro - Pure World Explorer',
    description:
      "I'm a master's student at the University of Science and Technology of China (USTC), where I'm a member of the Intelligent Networks and Systems Laboratory (INT Lab).",
    faviconPath: '/src/assets/my-image.jpg',
  },
  pdf: {
    footer: 'The above CV information is for reference only. For specific CV details, please contact me directly.',
  },
} as const satisfies ReadonlyDeep<Config>;

export default config;
