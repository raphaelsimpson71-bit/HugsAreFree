'use client'

import JsonForm from '@/components/JsonForm'
import PageHero from '@/components/PageHero'
import contactSchema from '@/forms/contact.schema.json'

export default function ContactPage() {
  async function handleContact(data: Record<string, string>) {
    const res = await fetch('/api/contact', {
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
      <PageHero title="Contact" subtitle="We'd love to hear from you." tone="teal" />

      <section className="bg-brand-cream py-16">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black uppercase text-3xl text-brand-black mb-2">Send Us a Message</h2>
          <p className="text-brand-black/70 mb-8">
            Have a question, idea, or just want to say hello? Fill out the form below and we&apos;ll
            get back to you as soon as possible.
          </p>
          <JsonForm
            schema={contactSchema}
            onSubmit={handleContact}
            buttonClassName="bg-brand-teal text-white hover:opacity-90"
          />
        </div>
      </section>
    </div>
  )
}
