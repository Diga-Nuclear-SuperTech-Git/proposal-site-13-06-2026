import * as React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  className?: string
  asChild?: boolean
}

export function Button({ variant = 'primary', className, asChild, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-3xl border px-6 py-3 text-sm font-semibold transition duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-aurora/40'
  const variantStyles =
    variant === 'secondary'
      ? 'border-white/10 bg-white/5 text-slate-100 hover:border-white/20 hover:bg-white/10'
      : 'border-transparent bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 text-white shadow-glow hover:brightness-110'

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(base, variantStyles, className, children.props.className),
      ...props
    })
  }

  return (
    <button className={cn(base, variantStyles, className)} {...props}>
      {children}
    </button>
  )
}
