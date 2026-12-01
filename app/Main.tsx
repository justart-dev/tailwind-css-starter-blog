import Link from '@/components/Link'
import { categories } from 'app/myPicks/linkData'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'

type MainProps = {
  posts: CoreContent<Blog>[]
}

function formatCompactDate(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}.${month}.${day}`
}

export default function Home({ posts }: MainProps) {
  const recentPosts = posts.slice(0, 5)
  const personalProjects =
    categories.find((category) => category.title === '내가 만든 장난감들')?.links ?? []

  return (
    <div className="pt-12 pb-4 sm:pt-20">
      {/* Identity */}
      <header>
        <h1 className="text-[16px] font-medium tracking-[-0.015em] text-[var(--gray-1200)]">
          Justart-dev archive
        </h1>
        <p className="mt-0.5 text-[15px] text-[var(--gray-1000)]">Web Developer</p>
      </header>

      {/* Today / Intro */}
      <section className="mt-12 sm:mt-16">
        <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Intro</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[var(--gray-1100)]">
          <p>
            숨겨놓았는데, 잘 찾으셨네요. 여기는 개발하며 마주한 고민과 생각, 코드부터 삽질, 웹
            개발과 인프라, 아키텍처와 프로젝트 회고까지 그 과정에서 남은 흔적을 모아둔 작은
            아카이브입니다.
          </p>
          <p>
            함께 하면 즐거운 개발자가 되고 싶은 Justart입니다. 요즘은 새 오픈웨이트 모델 나오면
            커맨드코드에 물려보는 게 낙이에요.
          </p>
        </div>
      </section>

      {/* Writing */}
      <section className="mt-14 sm:mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Writing</h2>
          <Link
            href="/blog"
            className="text-[13px] text-[var(--gray-1000)] tabular-nums transition-colors duration-150 hover:text-[var(--gray-1200)]"
          >
            All {posts.length} posts
          </Link>
        </div>

        <ul className="mt-3 flex flex-col gap-0.5">
          {recentPosts.map((post) => (
            <li key={post.path}>
              <Link href={`/${post.path}`} className="list-row block no-underline">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[15px] font-medium text-[var(--gray-1200)]">
                    {post.title}
                  </span>
                  <time
                    dateTime={post.date}
                    className="shrink-0 text-[13px] text-[var(--gray-900)] tabular-nums"
                    suppressHydrationWarning
                  >
                    {formatCompactDate(post.date)}
                  </time>
                </div>
                {post.summary && (
                  <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-[var(--gray-1100)]">
                    {post.summary}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {/* Projects */}
      <section className="mt-14 sm:mt-16">
        <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Toy projects</h2>

        <ul className="mt-3 flex flex-col gap-0.5">
          {personalProjects.map((project) => (
            <li key={project.name}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="list-row block no-underline"
              >
                <div className="text-[15px] font-medium text-[var(--gray-1200)]">
                  {project.name}
                </div>
                <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--gray-1100)]">
                  {project.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
