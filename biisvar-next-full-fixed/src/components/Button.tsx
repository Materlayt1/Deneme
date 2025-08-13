import { ButtonHTMLAttributes } from 'react'
import clsx from 'clsx'

export default function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'secondary' }) {
  return (
    <button
      className={clsx(
        'px-4 py-2 rounded-md text-sm font-medium border focus:outline-none focus:ring',
        'bg-gray-900 text-white hover:bg-gray-800',
        className
      )}
      {...props}
    />
  )
}
