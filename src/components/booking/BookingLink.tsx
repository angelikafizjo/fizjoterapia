import type { ReactNode } from 'react'

type BookingLinkProps = {
  className: string
  children: ReactNode
}

function BookingLink({ className, children }: BookingLinkProps) {
  return (
    <a className={className} href="#booksy-widget">
      {children}
    </a>
  )
}

export default BookingLink
