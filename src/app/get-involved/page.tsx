'use client'

import JsonForm from '@/components/JsonForm'
import PageHero from '@/components/PageHero'
import joinSchema from '@/forms/join.schema.json'

export default function GetInvolvedPage() {
  async function handleJoin(data: Record<string, string>) {
    const res = await fetch('/api/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    if (!res.ok) return { success: false, error: json.error ?? 'Something went wrong.' }
    return { success: true }
  }

  return (
    <div>
      <PageHero title="Get Involved" subtitle="Join the movement. Make a difference." tone="teal" />

      <section className="bg-brand-cream py-16">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black uppercase text-3xl text-brand-black mb-2">Join the Movement</h2>
          <p className="text-brand-black/70 mb-8">
            Fill out the form below to join our community. We&apos;ll reach out with ways you can get involved
            locally and online.
          </p>
          <JsonForm
            schema={joinSchema}
            onSubmit={handleJoin}
            buttonClassName="bg-brand-pink text-white hover:opacity-90"
          />
        </div>
      </section>
    </div>
  )
}
