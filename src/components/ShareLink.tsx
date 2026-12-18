'use client'

import { useEffect, useState } from 'react'
import { Copy, Share2 } from 'lucide-react'

export default function ShareLink({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState('')

  const [nativeShare, setNativeShare] = useState(false)
  useEffect(() => setNativeShare(typeof navigator.share === 'function'), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Link copied')
    } catch {
      setStatus(url)
    }
  }

  async function share() {
    setStatus('')
    if (!navigator.share) return copy()
    try {
      await navigator.share({ title, url })
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setStatus(url)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-6 text-sm font-semibold text-foreground">
      {nativeShare && (
        <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-2 hover:underline" onClick={share}>
          <Share2 size={16} aria-hidden="true" /> Share
        </button>
      )}
      <a href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)}
        target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">
        Share on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-2 hover:underline" onClick={copy}>
        <Copy size={16} aria-hidden="true" /> Copy link
      </button>
      <span role="status" className="min-w-0 select-all [overflow-wrap:anywhere]">{status}</span>
    </div>
  )
}
