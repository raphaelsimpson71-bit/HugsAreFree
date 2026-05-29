import Link from 'next/link'

export default function MissionSection() {
  return (
    <section id="about" className="bg-brand-cream pt-[30px] pb-[70px]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
          {/* Teal brushy panel */}
          <div className="bg-brand-teal text-white px-10 py-11 rounded-[40px_60px_50px_70px]">
            <div className="text-[26px] text-brand-black">♥</div>
            <h2 className="text-[28px] md:text-[40px] font-black uppercase mt-2 mb-4 tracking-[-0.01em]">
              Our Mission
            </h2>
            <p className="text-[15px] leading-[1.65] text-white/95 max-w-[420px] mb-[26px]">
              We&apos;re here to remind the world that everyone deserves kindness, connection, and
              support. Hugs Are Free is a movement dedicated to spreading love, raising mental health
              awareness, and creating stronger, more caring communities.
            </p>
            <Link
              href="/about"
              className="inline-block bg-brand-black text-white px-[30px] py-[15px] rounded-full text-[13px] font-extrabold tracking-[0.06em] uppercase shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-all"
            >
              Learn More
            </Link>
          </div>

          {/* Photo placeholder with hand-drawn ticks */}
          <div className="relative aspect-[4/3] bg-gradient-to-br from-[#e8e2d4] to-[#d4ccbb] border-[3px] border-brand-black rounded-[18px] flex flex-col items-center justify-center gap-2.5 text-brand-black/50 text-[13px] font-semibold text-center p-5">
            {/* corner brackets */}
            <span className="absolute -top-3 -left-3 w-[22px] h-[22px] border-[3px] border-brand-black border-r-0 border-b-0" />
            <span className="absolute -bottom-3 -right-3 w-[22px] h-[22px] border-[3px] border-brand-black border-l-0 border-t-0" />
            {/* motion ticks */}
            <span className="absolute w-[18px] h-[3px] bg-brand-black rounded -top-3.5 right-[30px] rotate-[50deg]" />
            <span className="absolute w-[18px] h-[3px] bg-brand-black rounded top-5 -right-4 -rotate-[10deg]" />
            <span className="absolute w-[18px] h-[3px] bg-brand-black rounded -bottom-3.5 left-9 rotate-[40deg]" />
            <span className="text-[54px]">🫂</span>
            <span>Add group hug photo</span>
          </div>
        </div>
      </div>
    </section>
  )
}
