import Daisy from './Daisy'

type Tone = 'yellow' | 'teal' | 'pink'

const TONES: Record<Tone, { bg: string; text: string; sub: string; stroke?: string }> = {
  yellow: {
    bg: 'radial-gradient(circle at 18% 22%, rgba(255,255,255,.28) 0, transparent 38%), radial-gradient(circle at 82% 78%, rgba(0,0,0,.07) 0, transparent 42%), radial-gradient(circle at 60% 40%, #FFC845 0, #FDB827 70%)',
    text: 'text-brand-black',
    sub: 'text-brand-black/70',
  },
  teal: {
    bg: '#00B4B4',
    text: 'text-white',
    sub: 'text-white/85',
  },
  pink: {
    bg: '#FF3E8A',
    text: 'text-white',
    sub: 'text-white/85',
  },
}

export default function PageHero({
  title,
  subtitle,
  tone = 'yellow',
}: {
  title: string
  subtitle?: string
  tone?: Tone
}) {
  const t = TONES[tone]
  return (
    <section className="relative overflow-hidden" style={{ background: t.bg }}>
      <Daisy className="absolute -top-6 -left-6 w-28 h-28 opacity-20" />
      <Daisy className="absolute -bottom-8 -right-8 w-36 h-36 opacity-20" spin />
      <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
        <h1 className={`font-marker ${t.text} text-5xl md:text-7xl leading-[0.9] [text-shadow:3px_3px_0_rgba(0,0,0,0.08)]`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`mt-5 font-extrabold uppercase tracking-[0.04em] text-sm md:text-base ${t.sub}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
