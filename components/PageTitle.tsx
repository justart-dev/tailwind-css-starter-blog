import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

export default function PageTitle({ children, className }: Props) {
  return (
    <h1
      className={`text-[24px] leading-[1.3] font-semibold tracking-[-0.025em] text-[var(--gray-1200)] sm:text-[28px]${className ? ` ${className}` : ''}`}
    >
      {children}
    </h1>
  )
}
