import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'
import container from 'markdown-it-container'
import { getStoryUpdates } from './story-updates.mjs'

export default defineConfig({
  title: "Xen Writing",
  description: "Stories written by TreeXen (+ more)",
  markdown: {
    theme: {
      light: "catppuccin-latte",
      dark: "catppuccin-mocha"
    }
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // MathJax config: $$...$$ for display math only.
    // inlineMath is empty so $...$ (used for money amounts) is NOT treated as math.
    [
      'script',
      {},
      `window.MathJax = {
        tex: {
          inlineMath: [],
          displayMath: [['$$', '$$']],
          processEscapes: false,
        },
      };`,
    ],
    [
      'script',
      {
        src: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js',
        defer: true,
      },
    ],
    // Re-typeset MathJax on VitePress client-side navigation.
    [
      'script',
      { defer: true },
      `(function () {
        var typesetting = false
        var observer = new MutationObserver(function () {
          if (typesetting || !window.MathJax || !window.MathJax.typesetPromise) return
          typesetting = true
          observer.disconnect()
          window.MathJax.typesetPromise().then(function () {
            observer.observe(document.body, { childList: true, subtree: true })
            typesetting = false
          })
        })
        var check = setInterval(function () {
          if (window.MathJax && window.MathJax.typesetPromise) {
            clearInterval(check)
            observer.observe(document.body, { childList: true, subtree: true })
            window.MathJax.typesetPromise()
          }
        }, 50)
      })();`,
    ],
  ],
  sitemap: {
    hostname: 'https://xenwriting.com'
  },
  themeConfig: {
    // newest chapter commit per story folder, read from git history at build time
    storyUpdates: getStoryUpdates(),
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'discord', link: 'https://discord.com/invite/et2Yyyn62p' },
      { icon: 'github', link: 'https://github.com/xenwriting/xenwriting-web' }
    ],
    nav: [
  { text: 'Home/Introduction', link: '/' },
  { text: 'Games', link: '/games/' },
      {
        text: 'Stories by TreeXen',
        items: [
          { text: 'Second Hand', link: '/second-hand/' },
          { text: 'The Xen Paradox', link: '/txp' },
          { text: 'A Drone With Emotions', link: '/adwe' },
          { text: 'Mark It With A Slit', link: '/miwas' },
          { text: 'Sentimental', link: '/sentimental' },
          { text: 'No One Believes Me', link: '/nobm' },
          { text: 'Industrialism', link: '/Industrialism' },
          { text: 'I\'m a Fucking Masochist', link: '/IAFM' }
        ]
      },
      {
        text: 'Stories by others',
        items: [
          { text: 'Onaduruun', link: '/onaduruun'},
          { text: 'Minecraft: The Quest To Revive _____', link: '/The Quest To Revive'},
          { text: 'Hatenals SCPs', link: '/hatenals-SCPs'}

        ]
      }
    ],
    sidebar: [
      {
        text: 'Stories by TreeXen',
        items: [
          { text: 'Second Hand', link: '/second-hand/' },
          { text: 'The Xen Paradox', link: '/txp' },
          { text: 'A Drone With Emotions', link: '/adwe' },
          { text: 'Mark It With A Slit', link: '/miwas' },
          { text: 'Sentimental', link: '/sentimental' },
          { text: 'No One Believes Me', link: '/nobm' },
          { text: 'Industrialism', link: '/Industrialism' },
          { text: 'I\'m a Fucking Masochist', link: '/IAFM' }
        ]
      },
      {
        text: 'Stories by others',
        items: [
          { text: 'Onaduruun', link: '/onaduruun'},
          { text: 'Minecraft: The Quest To Revive _____', link: '/The Quest To Revive'},
          { text: 'Hatenals SCPs', link: '/hatenals-SCPs'}
        ]
      }
    ],
    docFooter: {
      prev: false,
      next: false
    },
    footer: {
      items: [
        { text: 'Source Code', link: 'https://github.com/xenwriting/xenwriting-web' },
        { text: 'Discord', link: 'https://discord.com/invite/et2Yyyn62p' }
        ],
      copyright: 'Copyright © 2026 TreeXen and Contributors'
    }
  }
})
