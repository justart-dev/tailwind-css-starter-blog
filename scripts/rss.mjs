import { writeFileSync, mkdirSync } from 'fs'
import path from 'path'
import { slug } from 'github-slugger'
import { escape } from 'pliny/utils/htmlEscaper.js'
import siteMetadata from '../data/siteMetadata.js'
import tagData from '../app/tag-data.json' with { type: 'json' }
import { allBlogs } from '../.contentlayer/generated/index.mjs'
import { sortPosts } from 'pliny/utils/contentlayer.js'

const outputFolder = process.env.EXPORT ? 'out' : 'public'

function wrapCdata(value) {
  return `<![CDATA[${String(value).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`
}

function formatInlineMarkdown(text, siteUrl) {
  let out = escape(text)
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    (_, alt, rawSrc) =>
      `<img alt="${alt}" src="${rawSrc.startsWith('/') ? `${siteUrl}${rawSrc}` : rawSrc}" />`
  )
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label, rawHref) =>
      `<a href="${rawHref.startsWith('/') ? `${siteUrl}${rawHref}` : rawHref}">${label}</a>`
  )
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  return out
}

function markdownToFeedHtml(raw, siteUrl) {
  const lines = String(raw || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
  const blocks = []
  let inCode = false
  let codeBuffer = []
  let paragraphBuffer = []

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      blocks.push(`<p>${formatInlineMarkdown(paragraphBuffer.join(' '), siteUrl)}</p>`)
      paragraphBuffer = []
    }
  }

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushParagraph()
      if (!inCode) {
        inCode = true
        codeBuffer = []
      } else {
        blocks.push(`<pre><code>${escape(codeBuffer.join('\n'))}</code></pre>`)
        inCode = false
        codeBuffer = []
      }
      continue
    }

    if (inCode) {
      codeBuffer.push(line)
      continue
    }

    const trimmed = line.trim()
    if (!trimmed) {
      flushParagraph()
      continue
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      flushParagraph()
      const level = Math.min(headingMatch[1].length + 1, 4)
      blocks.push(`<h${level}>${formatInlineMarkdown(headingMatch[2], siteUrl)}</h${level}>`)
      continue
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      flushParagraph()
      const itemText = trimmed.replace(/^([-*]|\d+\.)\s+/, '')
      blocks.push(`<p>• ${formatInlineMarkdown(itemText, siteUrl)}</p>`)
      continue
    }

    if (trimmed.startsWith('>')) {
      flushParagraph()
      blocks.push(
        `<blockquote>${formatInlineMarkdown(trimmed.replace(/^>\s?/, ''), siteUrl)}</blockquote>`
      )
      continue
    }

    if (trimmed === '---' || trimmed === '***') {
      flushParagraph()
      blocks.push('<hr />')
      continue
    }

    paragraphBuffer.push(trimmed)
  }

  flushParagraph()
  if (inCode && codeBuffer.length > 0) {
    blocks.push(`<pre><code>${escape(codeBuffer.join('\n'))}</code></pre>`)
  }

  return blocks.join('\n')
}

const generateRssItem = (config, post) => `
  <item>
    <guid>${config.siteUrl}/blog/${post.slug}</guid>
    <title>${escape(post.title)}</title>
    <link>${config.siteUrl}/blog/${post.slug}</link>
    ${post.summary ? `<description>${escape(post.summary)}</description>` : ''}
    <content:encoded>${wrapCdata(markdownToFeedHtml(post.body?.raw, config.siteUrl))}</content:encoded>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <author>${config.email} (${config.author})</author>
    ${post.tags ? post.tags.map((t) => `<category>${escape(t)}</category>`).join('') : ''}
  </item>
`

const generateRss = (config, posts, page = 'feed.xml') => `
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
    <channel>
      <title>${escape(config.title)}</title>
      <link>${config.siteUrl}/blog</link>
      <description>${escape(config.description)}</description>
      <language>${config.language}</language>
      <managingEditor>${config.email} (${config.author})</managingEditor>
      <webMaster>${config.email} (${config.author})</webMaster>
      ${posts.length > 0 ? `<lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : ''}
      <atom:link href="${config.siteUrl}/${page}" rel="self" type="application/rss+xml"/>
      ${posts.map((post) => generateRssItem(config, post)).join('')}
    </channel>
  </rss>
`

async function generateRSS(config, allBlogs, page = 'feed.xml') {
  const publishPosts = sortPosts(allBlogs.filter((post) => post.draft !== true))
  if (publishPosts.length > 0) {
    const rss = generateRss(config, publishPosts)
    writeFileSync(`./${outputFolder}/${page}`, rss)

    for (const tag of Object.keys(tagData)) {
      const filteredPosts = publishPosts.filter(
        (post) => Array.isArray(post.tags) && post.tags.map((t) => slug(t)).includes(tag)
      )
      const tagRss = generateRss(config, filteredPosts, `tags/${tag}/${page}`)
      const rssPath = path.join(outputFolder, 'tags', tag)
      mkdirSync(rssPath, { recursive: true })
      writeFileSync(path.join(rssPath, page), tagRss)
    }
  }
}

const rss = () => {
  generateRSS(siteMetadata, allBlogs)
  console.log('RSS feed generated...')
}
export default rss
