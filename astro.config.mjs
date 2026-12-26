import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mugsy33-aska.github.io',
  base: '/cinema-manual',
  integrations: [
    starlight({
      title: 'Cinema Manual',
      description: 'How to film ASKA with the Cinema mod.',
      customCss: ['./src/styles/manual.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Mugsy33-Aska/cinema-manual',
        },
      ],
      sidebar: [
        { label: 'Contents', link: '/' },
        {
          label: 'Getting started',
          items: ['film-your-first-shot'],
        },
      ],
    }),
  ],
});
