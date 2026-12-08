import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Para o GitHub Pages: preencher SITE e BASE quando o repositório existir.
export default defineConfig({
  site: process.env.SITE,
  base: process.env.BASE || '/',
  integrations: [
    starlight({
      title: 'KOEMANE Wiki',
      favicon: '/favicon.png',
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        'pt-br': { label: 'Português', lang: 'pt-BR' },
        ja: { label: '日本語', lang: 'ja' },
      },
      customCss: ['./src/styles/koemane.css'],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      social: [
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/AdDQRgN6Ky' },
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@VoidwellStudio' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/voidwellstudio' },
      ],
      sidebar: [
        {
                "label": "Home",
                "translations": {
                        "pt-BR": "Página inicial",
                        "ja": "ホーム"
                },
                "slug": "home"
        },
        {
                "label": "Start here",
                "translations": {
                        "pt-BR": "Começar",
                        "ja": "はじめに"
                },
                "items": [
                        "how-to-play",
                        "modes",
                        "controls"
                ]
        },
        {
                "label": "Guide",
                "translations": {
                        "pt-BR": "Guia",
                        "ja": "ガイド"
                },
                "items": [
                        "items",
                        "hiding",
                        "map",
                        "puzzles",
                        "koemane",
                        "tips"
                ]
        },
        {
                "label": "Spoilers",
                "translations": {
                        "pt-BR": "Spoilers",
                        "ja": "ネタバレ"
                },
                "items": [
                        "exits",
                        "achievements",
                        "story"
                ]
        },
        {
                "label": "Project",
                "translations": {
                        "pt-BR": "Projeto",
                        "ja": "プロジェクト"
                },
                "items": [
                        "versions",
                        "voidwell"
                ]
        }
],
    }),
  ],
});
