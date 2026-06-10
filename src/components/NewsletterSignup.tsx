'use client'

import { useState } from 'react'
import Daisy from './Daisy'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    setMessage('')
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    const json = await res.json()
    if (res.ok) {
      setStatus('success')
      setEmail('')
      setMessage('Thanks for subscribing! 🎉')
      setTimeout(() => { setStatus('idle'); setMessage('') }, 4000)
    } else {
      setStatus('error')
      setMessage(json.error ?? 'Could not subscribe. Try again.')
    }
  }

  return (
    <section id="involved" className="bg-brand-pink text-white py-12">
      <div className="max-w-[1180px] mx-auto px-6 flex flex-wrap items-center justify-between gap-9">
        <div className="flex items-center gap-5 flex-1 min-w-[280px]">
          <Daisy className="w-[50px] h-[50px] shrink-0" />
          <div>
            <h2 className="text-[24px] md:text-[34px] font-black uppercase leading-none mb-1.5">
              Stay in the Loop
            </h2>
            <p className="text-sm opacity-95 max-w-[360px] leading-[1.5]">
              Get updates on events, new merch, and ways to make a difference.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex bg-white rounded-full p-1.5 min-w-[320px] w-full sm:w-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="flex-1 bg-transparent outline-none px-[18px] py-3 text-sm text-brand-black placeholder:text-brand-black/40"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-brand-black text-white px-[26px] py-3 rounded-full text-xs font-extrabold tracking-[0.06em] uppercase hover:brightness-150 transition-all disabled:opacity-60 whitespace-nowrap"
          >
            {status === 'loading' ? '...' : status === 'success' ? '✓ Done' : 'Subscribe'}
          </button>
        </form>
      </div>

      {/* Success message */}
      {status === 'success' && message && (
        <p className="text-center text-white font-bold text-sm mt-4">{message}</p>
      )}

      {/* Error message with dismiss */}
      {status === 'error' && message && (
        <div className="flex items-center justify-center gap-3 mt-4">
          <p className="text-white/90 text-sm font-medium">{message}</p>
          <button
            onClick={() => { setStatus('idle'); setMessage('') }}
            className="text-white/70 hover:text-white text-lg leading-none"
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  )
}
