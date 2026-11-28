import type { CSSProperties } from 'react'
import { Phone } from 'lucide-react'

import { site } from '@/lib/site'

export function FloatingCall() {
  return (
    <a
      href={`tel:${site.phoneTel}`}
      aria-label="Call Pure Water Solutions"
      className="group fixed bottom-4 left-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl shadow-red-600/40 transition-transform duration-300 hover:scale-110 active:scale-95 sm:bottom-6 sm:left-6 sm:size-16"
    >
      <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full bg-red-600" />
      <span
        aria-hidden="true"
        className="pulse-ring absolute inset-0 rounded-full bg-red-600"
        style={{ '--delay': '1.2s' } as CSSProperties}
      />
      <Phone className="relative size-7 sm:size-8 fill-white stroke-white" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="glass pointer-events-none absolute left-full ml-3 hidden -translate-x-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block"
      >
        Call Now
      </span>
    </a>
  )
}
