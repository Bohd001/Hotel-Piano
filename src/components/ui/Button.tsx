'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'gold'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  as?: 'button' | 'a'
  href?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center font-sans tracking-widest uppercase text-xs transition-all duration-400 ease-luxury focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group'

    const variants = {
      primary:
        'bg-navy-900 text-ivory-100 hover:bg-navy-800 border border-navy-900 hover:border-navy-800',
      secondary:
        'bg-ivory-200 text-navy-900 hover:bg-ivory-300 border border-ivory-300',
      ghost:
        'bg-transparent text-ivory-100 hover:text-gold-500 border border-transparent',
      outline:
        'bg-transparent text-navy-900 border border-navy-900 hover:bg-navy-900 hover:text-ivory-100',
      gold:
        'bg-gradient-gold text-navy-900 border border-gold-500 hover:opacity-90 font-medium',
    }

    const sizes = {
      sm: 'h-9 px-5 text-[10px]',
      md: 'h-11 px-7 text-xs',
      lg: 'h-13 px-9 text-xs',
      xl: 'h-14 px-12 text-xs',
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center bg-inherit">
            <svg
              className="h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </span>
        )}
        <span className={cn(loading && 'opacity-0')}>{children}</span>
      </button>
    )
  }
)

Button.displayName = 'Button'
export { Button }
