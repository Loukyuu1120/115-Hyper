import { defineConfig } from 'vitepress'

const sections = [
  { text: '开始使用', link: '/guide/', activeMatch: '/guide/' },
  { text: 'AI 助手', link: '/features/ai', activeMatch: '/features/ai' },
  { text: '功能教程', link: '/features/organize', activeMatch: '/features/(?!ai)' },
  { text: '插件', link: '/plugins/', activeMatch: '/plugins/' },
  { text: '常见问题', link: '/faq/', activeMatch: '/faq/' },
  { text: '购买授权', link: 'https://afdian.com/item/6750e3e2ebb611f19e26525400c8052f' },
]

const siteUrl = 'https://loukyuu1120.github.io/115-Hyper/'

export default defineConfig({
  lang: 'zh-CN',
  title: '115Hyper',
  description: '115Hyper 使用文档：Docker 部署、115 账号、STRM 同步、云盘整理、Emby 302 播放、HyperStage 放映台、资源订阅、AI 助手与插件。',
  base: '/115-Hyper/',
  cleanUrls: true,
  sitemap: { hostname: siteUrl },
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = new URL(path, siteUrl).href
    const title = pageData.title ? pageData.title + ' | 115Hyper' : '115Hyper'
    const description = pageData.description || '115Hyper：115 网盘媒体库管理、Emby 302 直连播放、STRM 自动入库与云盘整理。'
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:site_name', content: '115Hyper' }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { property: 'og:type', content: 'website' }],
    ]
  },
  lastUpdated: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/115-Hyper/logo.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '115Hyper 文档',
    nav: sections,
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '快速了解', link: '/guide/' },
          { text: '安装部署', link: '/guide/installation' },
          { text: '首次配置', link: '/guide/first-run' },
          { text: '115 账号', link: '/guide/accounts' },
          { text: 'STRM 同步', link: '/guide/strm' },
          { text: 'Emby 反代与 302 播放', link: '/guide/emby' },
          { text: '更新与备份', link: '/guide/upgrade' },
        ],
      },
      {
        text: '功能教程',
        items: [
          { text: '✦ AI 助手', link: '/features/ai' },
          { text: '云盘整理', link: '/features/organize' },
          { text: '找资源与订阅', link: '/features/resources' },
          { text: '下载与追番', link: '/features/downloads' },
          { text: '转存、离线与秒传', link: '/features/transfer' },
          { text: 'HyperStage 放映台', link: '/features/stage' },
          { text: 'WebDAV 与音乐服务', link: '/features/gateway' },
          { text: '推送、联动与运维', link: '/features/automation' },
        ],
      },
      { text: '插件', items: [{ text: '扩展插件库', link: '/plugins/' }] },
      { text: '常见问题', items: [{ text: '常见问题', link: '/faq/' }] },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Loukyuu1120/115-Hyper' }],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细结果',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关文档',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    editLink: { pattern: 'https://github.com/Loukyuu1120/115-Hyper/edit/main/docs/:path', text: '在 GitHub 上编辑此页' },
    footer: { message: '115Hyper 使用文档 · 截图来自演示实例，不含真实账号数据' },
  },
})
