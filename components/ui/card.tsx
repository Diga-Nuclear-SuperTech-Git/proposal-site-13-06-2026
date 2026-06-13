import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={cn('rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl', className)} {...props}>
      {children}
    </div>
  )
}
