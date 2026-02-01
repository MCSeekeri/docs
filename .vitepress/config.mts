import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",

  base: '/docs/',
  
  title: "My Awesome Project",
  description: "A VitePress Site",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Privacy', link: '/privacy' }
    ],
  },
  markdown: {
    config: (md) => {
      // 这里的 md 是 markdown-it 的实例
      md.set({ breaks: true }) // 允许单个换行符渲染为 <br>
    }
  }
})
