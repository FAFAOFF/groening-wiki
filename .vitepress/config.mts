import { defineConfig } from 'vitepress'

export default defineConfig({
  ignoreDeadLinks: true,
  lang: 'fr-FR',
  title: 'Groening Network',
  description: 'Wiki officiel du serveur Groening Network — règlements, guides et ressources',
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Groening Network',
    nav: [
      { text: 'Accueil', link: '/' },
      { text: 'Règlement', link: '/reglement/global' },
      { text: 'Guides', link: '/guides/touches-commandes' },
    ],
    sidebar: {
      '/reglement/': [
        {
          text: 'Règlement',
          items: [
            { text: 'Règlement global', link: '/reglement/global' },
            { text: 'Règlement illégal', link: '/reglement/illegal' },
            { text: 'Règlement services publics', link: '/reglement/services-publics' },
            { text: 'Règlement entreprise', link: '/reglement/entreprise' },
            { text: 'Règlement événementiel', link: '/reglement/evenementiel' },
          ],
        },
      ],
      '/guides/': [
        {
          text: 'Guides joueurs',
          items: [
            { text: 'Touches & commandes', link: '/guides/touches-commandes' },
            { text: 'Gestion de groupe', link: '/guides/gestion-groupe' },
            { text: 'Mort RP', link: '/guides/mort-rp' },
            { text: 'Radio & communication', link: '/guides/radio' },
          ],
        },
      ],
    },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/groening' },
    ],
    footer: {
      message: 'Groening Network — Serveur FiveM Roleplay',
      copyright: '© Groening Network',
    },
    docFooter: { prev: 'Page précédente', next: 'Page suivante' },
    outline: { label: 'Sur cette page' },
    lastUpdated: {
      text: 'Dernière mise à jour',
      formatOptions: { dateStyle: 'short', timeStyle: 'medium' },
    },
  },
})
