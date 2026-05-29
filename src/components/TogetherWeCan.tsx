const pillars = [
  {
    title: 'Break the Stigma',
    desc: "Let's talk about mental health.",
    icon: (
      <svg className="w-[62px] h-[62px] mb-4" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 56C32 56 6 40 6 22C6 13 13 7 20 7C26 7 30 11 32 15C34 11 38 7 44 7C51 7 58 13 58 22C58 40 32 56 32 56Z"
          fill="#FF3E8A"
          stroke="#111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Build Community',
    desc: 'Stronger together, kindness forever.',
    icon: (
      <svg className="w-[62px] h-[62px] mb-4" viewBox="0 0 64 64" fill="none">
        <circle cx="22" cy="20" r="9" fill="#00B4B4" stroke="#111" strokeWidth="3" />
        <circle cx="44" cy="20" r="9" fill="#00B4B4" stroke="#111" strokeWidth="3" />
        <path d="M8 52C8 42 14 36 22 36C30 36 36 42 36 52" fill="#00B4B4" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 52C30 42 36 36 44 36C52 36 58 42 58 52" fill="#00B4B4" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Share Love',
    desc: 'Small actions. Big impact.',
    icon: (
      <svg className="w-[62px] h-[62px] mb-4" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 56C32 56 6 40 6 22C6 13 13 7 20 7C26 7 30 11 32 15C34 11 38 7 44 7C51 7 58 13 58 22C58 40 32 56 32 56Z"
          fill="#7AC943"
          stroke="#111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Be the Change',
    desc: 'You never know who needs a hug.',
    icon: (
      <svg className="w-[62px] h-[62px] mb-4" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="26" fill="#FDB827" stroke="#111" strokeWidth="3" />
        <circle cx="23" cy="26" r="3.5" fill="#111" />
        <circle cx="41" cy="26" r="3.5" fill="#111" />
        <path d="M20 38C24 46 40 46 44 38" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
]

export default function TogetherWeCan() {
  return (
    <section className="bg-brand-cream pt-5 pb-20 text-center">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="text-[26px] md:text-[38px] font-black uppercase mb-12 tracking-[-0.01em]">
          Together, We Can:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`px-[26px] flex flex-col items-center hover:-translate-y-1.5 transition-transform pb-7 sm:pb-0 ${
                i < pillars.length - 1 ? 'md:border-r md:border-brand-black/10' : ''
              } ${i % 2 === 0 ? 'sm:border-r sm:border-brand-black/10 md:border-r' : 'sm:border-r-0'}`}
            >
              {p.icon}
              <h3 className="text-[15px] font-black uppercase tracking-[0.02em] mb-2">{p.title}</h3>
              <p className="text-[13px] leading-[1.5] text-brand-black/60 max-w-[170px]">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
