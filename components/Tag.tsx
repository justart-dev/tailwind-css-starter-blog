import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
  interactive?: boolean
  hashed?: boolean
}

const Tag = ({ text, interactive = true, hashed = false }: Props) => {
  const tagSlug = slug(text)
  const displayText = text.split(' ').join('-')

  const passiveClasses = 'inline-flex items-center text-[13px] text-[var(--gray-1000)]'
  const interactiveClasses =
    'inline-flex items-center rounded-md px-2 py-0.5 text-[13px] text-[var(--gray-1100)] no-underline transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]'

  if (!interactive) {
    return (
      <span className="inline-flex">
        <span className={passiveClasses}>{hashed ? `#${displayText}` : displayText}</span>
      </span>
    )
  }

  return (
    <span className="inline-flex">
      <Link href={`/tags/${tagSlug}`} className={interactiveClasses}>
        <span>{hashed ? `#${displayText}` : displayText}</span>
      </Link>
    </span>
  )
}

export default Tag
