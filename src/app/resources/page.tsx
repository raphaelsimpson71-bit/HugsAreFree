import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Resources | Hugs Are Free',
  description: 'Mental health resources, crisis support, and community tools from the Hugs Are Free movement.',
}

const resources = [
  {
    category: 'Crisis Support',
    color: 'bg-brand-pink',
    items: [
      { name: '988 Suicide & Crisis Lifeline', desc: 'Call or text 988 (US)', href: 'https://988lifeline.org' },
      { name: 'Crisis Text Line', desc: 'Text HOME to 741741', href: 'https://crisistextline.org' },
      { name: 'NAMI Helpline', desc: '1-800-950-NAMI (6264)', href: 'https://nami.org' },
    ],
  },
  {
    category: 'Mental Health',
    color: 'bg-brand-teal',
    items: [
      { name: 'NAMI — National Alliance on Mental Illness', desc: 'Education, advocacy, and support', href: 'https://nami.org' },
      { name: 'MentalHealth.gov', desc: 'US government mental health resources', href: 'https://mentalhealth.gov' },
      { name: 'Psychology Today', desc: 'Find a therapist near you', href: 'https://psychologytoday.com' },
    ],
  },
  {
    category: 'Community',
    color: 'bg-brand-yellow',
    items: [
      { name: 'Join Our Movement', desc: 'Become a member of the Hugs Are Free community', href: '/get-involved' },
      { name: 'Contact Us', desc: 'Reach out — we are here for you', href: '/contact' },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <div>
      <PageHero title="Resources" subtitle="You are not alone. Help is available." tone="yellow" />

      <section className="bg-brand-cream py-16">
        <div className="max-w-4xl mx-auto px-4 flex flex-col gap-12">
          {resources.map((section) => (
            <div key={section.category}>
              <div className={`inline-block ${section.color} text-brand-black font-black uppercase tracking-widest px-4 py-1 rounded mb-6 text-sm`}>
                {section.category}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="bg-white border-2 border-brand-black/10 rounded-xl p-5 hover:border-brand-pink transition-colors group"
                  >
                    <h3 className="font-black text-brand-black group-hover:text-brand-pink transition-colors">{item.name}</h3>
                    <p className="text-brand-black/60 text-sm mt-1">{item.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
