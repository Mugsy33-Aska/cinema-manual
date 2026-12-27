import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mugsy33-aska.github.io',
  base: '/cinema-manual',
  integrations: [
    starlight({
      title: 'Cinema Manual',
      description: 'How to set up cinematic shots in ASKA with the Cinema mod.',
      logo: { src: './src/assets/mark.svg', alt: '' },
      customCss: [
        '@fontsource-variable/alegreya',
        '@fontsource-variable/source-sans-3',
        './src/styles/manual.css',
      ],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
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
          items: ['set-up-your-first-shot'],
        },
        {
          label: 'Set up a shot',
          items: [
            'fly-the-free-camera',
            'save-and-organize-cameras',
            'choose-how-a-camera-moves',
            'choose-a-subject',
            'frame-the-shot',
          ],
        },
        {
          label: 'Use your shots',
          items: ['use-your-cameras-while-you-play', 'freeze-a-moment'],
        },
        {
          label: 'Reference',
          items: ['keys', 'settings', 'fix-a-problem'],
        },
      ],
    }),
  ],
});
