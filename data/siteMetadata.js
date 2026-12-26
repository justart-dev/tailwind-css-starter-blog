/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Justart-dev Blog',
  author: 'Justart',
  headerTitle: 'Justart-dev',
  description: '웹 개발, 프로젝트 회고, 기술 인사이트를 정리하는 개인 개발 아카이브',
  language: 'ko-KR',
  theme: 'system', // system, dark or light
  siteUrl: 'https://justart-dev.pages.dev',
  siteRepo: 'https://github.com/justart-dev/tailwind-css-starter-blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/avatar.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/og-justart-dev-cover.png`,
  email: 'hbd9425@gmail.com',
  github: 'https://github.com/justart-dev',
  x: '',
  twitter: '',
  facebook: '',
  youtube: '',
  linkedin: '',
  threads: 'https://www.threads.com/@d.g_justart?igshid=NTc4MTIwNjQ2YQ==',
  instagram: 'https://www.instagram.com/d.g_justart/',
  medium: '',
  bluesky: '',
  notion: 'https://www.notion.so/parklego/Justart-dev-95a04974aa47476e9930ba3b214441a8',
  locale: 'ko-KR',
  keywords:
    '프론트엔드, 웹 개발, React, Next.js, TypeScript, JavaScript, 인프라, 아키텍처, 프로젝트 회고, 개발 블로그',
  // set to true if you want a navbar fixed to the top
  stickyNav: true,
  // Analytics is loaded directly via Umami Cloud <Script> in app/layout.tsx
  analytics: {},
  newsletter: {
    // supports mailchimp, buttondown, convertkit, klaviyo, revue, emailoctopus, beehive
    // Please add your .env file and modify it according to your selection
    provider: 'buttondown',
  },
  comments: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // Select a provider and use the environment variables associated to it
    // https://vercel.com/docs/environment-variables
    provider: 'giscus', // supported providers: giscus, utterances, disqus
    giscusConfig: {
      // Visit the link below, and follow the steps in the 'configuration' section
      // https://giscus.app/
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: 'pathname', // supported options: pathname, url, title
      reactions: '1', // Emoji reactions: 1 = enable / 0 = disable
      // Send discussion metadata periodically to the parent window: 1 = enable / 0 = disable
      metadata: '0',
      // theme example: light, dark, dark_dimmed, dark_high_contrast
      // transparent_dark, preferred_color_scheme, custom
      theme: 'light',
      // theme when dark mode
      darkTheme: 'transparent_dark',
      // If the theme option above is set to 'custom`
      // please provide a link below to your custom theme css file.
      // example: https://giscus.app/themes/custom_example.css
      themeURL: '',
      // This corresponds to the `data-lang="en"` in giscus's configurations
      lang: 'ko',
    },
  },
  search: {
    provider: 'kbar', // kbar or algolia
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`, // path to load documents to search
    },
    // provider: 'algolia',
    // algoliaConfig: {
    //   // The application ID provided by Algolia
    //   appId: 'R2IYF7ETH7',
    //   // Public API key: it is safe to commit it
    //   apiKey: '599cec31baffa4868cae4e79f180729b',
    //   indexName: 'docsearch',
    // },
  },
}

module.exports = siteMetadata
