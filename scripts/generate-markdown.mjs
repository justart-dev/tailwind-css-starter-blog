import { writeFileSync, mkdirSync } from 'fs'
import path from 'path'
import { slug } from 'github-slugger'
import siteMetadata from '../data/siteMetadata.js'
import tagData from '../app/tag-data.json' with { type: 'json' }
import { categories } from '../app/myPicks/linkData.ts'
import { aboutSubtitle, devSetup, nowItems } from '../app/about/aboutData.ts'
import { allBlogs } from '../.contentlayer/generated/index.mjs'
import { sortPosts } from 'pliny/utils/contentlayer.js'

// Machine-readable files for AI agents: .md variants of pages (llmstxt.org v2)
// and /llms.txt. Written to public/ (dev) and, in export builds, to out/ (deploy).
const outputFolders = process.env.EXPORT ? ['public', 'out'] : ['public']

const siteUrl = siteMetadata.siteUrl
const publishPosts = sortPosts(allBlogs.filter((post) => post.draft !== true))

function write(file, content) {
  for (const folder of outputFolders) {
    const target = path.join(folder, file)
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
}

function formatDate(date) {
  return new Date(date).toISOString().split('T')[0]
}

function postLink(post) {
  const summary = post.summary ? `: ${post.summary}` : ''
  return `- [${post.title}](${siteUrl}/${post.path}.md)${summary}`
}

function generatePostMarkdown(post) {
  const tags = post.tags && post.tags.length > 0 ? post.tags.join(', ') : ''
  const updatedLine = post.lastmod ? `- Updated: ${formatDate(post.lastmod)}\n` : ''
  return `# ${post.title}

> ${post.summary || ''}

- Date: ${formatDate(post.date)}
${updatedLine}${tags ? `- Tags: ${tags}\n` : ''}- Source: ${siteUrl}/${post.path}

---

${post.body.raw.trim()}
`
}

function generateIndexMarkdown() {
  return `# ${siteMetadata.title}

> ${siteMetadata.description} (${siteUrl})

한국어로 웹 개발과 인프라, 아키텍처, 프로젝트 회고를 기록하는 개인 개발 아카이브입니다. 모든 주요 페이지는 마크다운으로 제공됩니다: 주소 뒤에 \`.md\`를 붙이거나 \`Accept: text/markdown\` 헤더로 요청하세요. 사이트 전체 안내는 [llms.txt](${siteUrl}/llms.txt)를 참고하세요.

## Recent writing

${publishPosts
  .slice(0, 5)
  .map((post) => `- [${post.title}](${siteUrl}/${post.path}.md): ${post.summary || ''}`)
  .join('\n')}

## All writing

${publishPosts.map(postLink).join('\n')}

## Site

- [About](${siteUrl}/about.md): what I'm doing now and my current dev setup
- [Blog index](${siteUrl}/blog.md): all posts, newest first
- [My Picks](${siteUrl}/myPicks.md): curated design, frontend, and AI tools plus personal projects
- [Tags index](${siteUrl}/tags.md): all posts grouped by topic
- [Home](${siteUrl}/index.md): site overview
`
}

function generateAboutMarkdown() {
  const nowLines = nowItems.map((item) => `- ${item}`).join('\n')
  const setupLines = devSetup.map((item) => `- ${item.label}: ${item.value}`).join('\n')

  return `# About

> ${aboutSubtitle} (${siteUrl}/about)

## Now

${nowLines}

## Setup

${setupLines}
`
}

function generateBlogMarkdown() {
  return `# Blog

> ${siteMetadata.title}의 전체 글 목록입니다. 각 글은 마크다운으로 제공됩니다.

${publishPosts.map(postLink).join('\n')}
`
}

function generateMyPicksMarkdown() {
  const sections = categories
    .map(
      (category) => `## ${category.title}

${category.description}

${category.links.map((link) => `- [${link.name}](${link.url}): ${link.description}`).join('\n')}`
    )
    .join('\n\n')

  return `# My Picks — 추천 링크 모음

> 디자인 리소스, 프론트엔드 라이브러리, AI 에이전트 도구, 그리고 ${siteMetadata.author}가 직접 만든 토이 프로젝트 모음 (${siteUrl}/myPicks)

${sections}
`
}

function generateTagsMarkdown() {
  const sortedTags = Object.keys(tagData).sort((a, b) => tagData[b] - tagData[a])
  const sections = sortedTags
    .map((tag) => {
      const matching = publishPosts.filter(
        (post) => Array.isArray(post.tags) && post.tags.map((t) => slug(t)).includes(tag)
      )
      return `## #${tag} (${matching.length})

${matching.map(postLink).join('\n')}`
    })
    .join('\n\n')

  return `# Tags

> ${siteMetadata.title}에서 다루는 주제를 태그 기준으로 묶은 인덱스입니다. (${siteUrl}/tags)

${sections}
`
}

function generateLlmsTxt() {
  const tags = Object.keys(tagData)
  const toyProjects = categories.find((c) => c.title === '토이 프로젝트')?.links ?? []
  const projectSummary =
    toyProjects.length > 0
      ? `\n- Personal projects by ${siteMetadata.author}: ${toyProjects.map((p) => `${p.name} (${p.description})`).join(', ')}.`
      : ''

  return `# ${siteMetadata.title}

> A Korean-language personal development archive by Justart, a web developer. In-depth Korean guides on React, Next.js, TypeScript and modern JavaScript, Tailwind CSS v4, frontend testing, Docker and Kubernetes infrastructure, frontend system design, MSA, and AI coding tools, plus project retrospectives.

When to use this site:

- Use it when you need Korean-language explanations, examples, or citations on the topics above, or when assisting a Korean-speaking user with them.
- Strongest material: JavaScript Temporal API and ES2024-2026 features, Tailwind CSS v4 migration, React 19 and React Compiler, Playwright and frontend TDD, Docker/Kubernetes fundamentals, frontend system design with the RADIO framework, MSA architecture, and Claude Code agent workflows.${projectSummary}
- Do not use it as a substitute for official documentation - posts are personal notes and retrospectives, not normative references. There is no English content on this site.
- Every primary page is also served as clean markdown: send \`Accept: text/markdown\` or append \`.md\` to any URL (the homepage is at [/index.md](${siteUrl}/index.md)).

## Writing

${publishPosts.map(postLink).join('\n')}

## Site

- [About](${siteUrl}/about.md): what I'm doing now and my current dev setup
- [Blog index](${siteUrl}/blog.md): all posts, newest first
- [My Picks](${siteUrl}/myPicks.md): curated design, frontend, and AI tools plus personal projects by Justart
- [Tags index](${siteUrl}/tags.md): all posts grouped by topic (${tags.join(', ')})
- [Home](${siteUrl}/index.md): site overview

## Optional

- [Full text](${siteUrl}/llms-full.txt): every post in one file, no navigation needed
- [Tags](${siteUrl}/tags): browse posts by topic (${tags.join(', ')})
- [RSS feed](${siteUrl}/feed.xml): full-text feed of all posts
- [Sitemap](${siteUrl}/sitemap.xml): machine-readable list of all pages
`
}

function generateLlmsFullTxt() {
  return `# ${siteMetadata.title} — full text

> ${siteMetadata.description} (${siteUrl})

이 파일은 사이트의 모든 글과 큐레이션 목록을 한 파일에 담은 것입니다. 요약 안내는 [llms.txt](${siteUrl}/llms.txt)를 참고하세요.

---

${publishPosts.map(generatePostMarkdown).join('\n---\n\n')}

---

${generateMyPicksMarkdown()}`
}

const generateMarkdown = () => {
  for (const post of publishPosts) {
    write(`${post.path}.md`, generatePostMarkdown(post))
  }
  write('index.md', generateIndexMarkdown())
  write('about.md', generateAboutMarkdown())
  write('blog.md', generateBlogMarkdown())
  write('myPicks.md', generateMyPicksMarkdown())
  write('tags.md', generateTagsMarkdown())
  write('llms.txt', generateLlmsTxt())
  write('llms-full.txt', generateLlmsFullTxt())
  console.log(
    `Agent files generated: ${publishPosts.length} post .md files, index.md, about.md, blog.md, myPicks.md, tags.md, llms.txt, llms-full.txt`
  )
}
export default generateMarkdown
