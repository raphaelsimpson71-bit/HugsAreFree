import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'About | Hugs Are Free',
  description: 'Learn about the Hugs Are Free movement — who we are, why we exist, and what we believe.',
}

export default function AboutPage() {
  return (
    <div>
      <PageHero title="About Us" subtitle="A Movement of Kindness. A Culture of Care." tone="yellow" />

      <section className="bg-brand-cream py-16">
        <div className="max-w-3xl mx-auto px-4 flex flex-col gap-10">
          <div>
            <h2 className="font-black uppercase text-3xl text-brand-black mb-4">Who We Are</h2>
            <p className="text-lg text-brand-black/80 leading-relaxed">
              Hugs Are Free is a community-driven movement built on one simple truth: kindness costs nothing.
              We believe that every person deserves to feel seen, heard, and supported — and that together,
              we can build a world that reflects that belief.
            </p>
          </div>

          <div>
            <h2 className="font-black uppercase text-3xl text-brand-black mb-4">Why We Exist</h2>
            <p className="text-lg text-brand-black/80 leading-relaxed">
              Mental health challenges affect millions of people every day. Loneliness, stigma, and
              disconnection are real — but so is the power of community. We started Hugs Are Free to
              create a space where people feel safe, welcomed, and loved, no matter where they are in life.
            </p>
          </div>

          <div>
            <h2 className="font-black uppercase text-3xl text-brand-black mb-4">What We Believe</h2>
            <ul className="flex flex-col gap-3 text-lg text-brand-black/80">
              <li className="flex gap-3 items-start"><span className="text-brand-pink font-black">→</span> Everyone deserves kindness, without conditions</li>
              <li className="flex gap-3 items-start"><span className="text-brand-pink font-black">→</span> Mental health conversations should be normalized</li>
              <li className="flex gap-3 items-start"><span className="text-brand-pink font-black">→</span> Small acts of love create ripples of change</li>
              <li className="flex gap-3 items-start"><span className="text-brand-pink font-black">→</span> Community is our greatest strength</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link
              href="/get-involved"
              className="bg-brand-pink text-white font-extrabold uppercase tracking-[0.06em] text-sm px-8 py-4 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:brightness-105 transition-all"
            >
              Join the Movement
            </Link>
            <Link
              href="/contact"
              className="bg-brand-black text-white font-extrabold uppercase tracking-[0.06em] text-sm px-8 py-4 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
