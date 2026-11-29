import { defineConfig } from 'vitepress';

// ====== 上传 GitHub 前，仅需修改下面这两行 ======
const GITHUB_USER = 'pingyao680-oss'; // 已绑定你的 GitHub 用户名
const REPO_NAME = 'XZFplayer';          // 公开展示仓库名（若是 username.github.io 根仓库则把下方 base 改为 '/'）
// ================================================

const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO_NAME}`;
const RELEASES_URL = `${REPO_URL}/releases`;

export default defineConfig({
  lang: 'zh-CN',
  title: 'XZFplayer',
  description: 'OSR2+ / SR6 全能桌面交互工作台 — 色块化+折线热力图 · 免脚本简洁控制 · AI 小酒馆 · 内置多脚本方案 · 调试台与六轴同步',
  base: `/${REPO_NAME}/`,
  lastUpdated: false,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: `/${REPO_NAME}/favicon.ico` }]
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'XZFplayer',

    nav: [
      { text: '首页', link: '/' },
      { text: '下载安装', link: '/download' },
      { text: '使用指南', link: '/guide' },
      { text: '更新日志', link: '/changelog' },
      { text: 'Releases 下载', link: RELEASES_URL }
    ],

    sidebar: {
      '/guide': [
        {
          text: '快速上手',
          items: [
            { text: '软件总览与上手流程', link: '/guide' },
            { text: '下载安装与避坑说明', link: '/download' },
            { text: '版本更新日志', link: '/changelog' }
          ]
        }
      ],
      '/download': [
        {
          text: '获取与部署',
          items: [
            { text: '下载安装与避坑说明', link: '/download' },
            { text: '软件总览与上手流程', link: '/guide' }
          ]
        }
      ],
      '/changelog': [
        {
          text: '版本记录',
          items: [
            { text: '更新日志', link: '/changelog' },
            { text: '下载最新版', link: '/download' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: REPO_URL }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    footer: {
      message: '赛博魅魔小作坊 · 免费闭源分发（严禁任何倒卖行为）',
      copyright: 'XZFplayer © 2026'
    }
  }
});
