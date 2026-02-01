import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",

  base: '/docs/',
  
  title: "NotificationCat VR",
  description: "Online Manual for NotificationCat VR",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Privacy', link: '/privacy' }
    ],
  },
  markdown: {
    config: (md) => {
      md.set({ breaks: true })
    }
  }
})
