import Link from 'next/link'
import Daisy from './Daisy'

export default function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] bg-brand-cream">
      {/* LEFT — golden painterly */}
      <div
        className="relative z-10 px-6 py-[50px] md:py-[70px] md:pr-[70px] md:[clip-path:polygon(0_0,100%_0,92%_100%,0%_100%)]"
        style={{
          paddingLeft: 'max(24px, calc((100vw - 1180px)/2 + 24px))',
          background:
            'radial-gradient(circle at 18% 22%, rgba(255,255,255,.28) 0, transparent 38%), radial-gradient(circle at 82% 78%, rgba(0,0,0,.07) 0, transparent 42%), radial-gradient(circle at 60% 40%, #FFC845 0, #FDB827 70%)',
        }}
      >
        <h1 className="font-marker text-brand-black leading-[0.86] tracking-[0.01em] text-[64px] sm:text-[88px] lg:text-[128px] [text-shadow:3px_3px_0_rgba(0,0,0,0.08)]">
          HUGS
          <br />
          ARE{' '}
          <span
            className="text-brand-pink"
            style={{ WebkitTextStroke: '2px #c41f63', paintOrder: 'stroke fill' }}
          >
            FREE
          </span>
        </h1>
        <p className="mt-[26px] font-extrabold uppercase text-[14px] md:text-[18px] tracking-[0.02em] leading-[1.45]">
          A Movement of Kindness.
          <br />
          A Culture of Care.
        </p>
        <div className="flex gap-4 mt-[34px] flex-wrap">
          <Link
            href="/get-involved"
            className="inline-block bg-brand-teal text-white px-[30px] py-[15px] rounded-full text-[13px] font-extrabold tracking-[0.06em] uppercase shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:brightness-105 transition-all"
          >
            Join the Movement
          </Link>
          <Link
            href="/shop"
            className="inline-block bg-brand-pink text-white px-[30px] py-[15px] rounded-full text-[13px] font-extrabold tracking-[0.06em] uppercase shadow-[0_4px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:brightness-105 transition-all"
          >
            Shop Merch
          </Link>
        </div>
      </div>

      {/* RIGHT — logo + accents */}
      <div className="relative bg-brand-cream flex items-center justify-center p-[50px] md:p-10">
        <div className="absolute top-[14%] left-[14%] text-brand-pink leading-none">
          <span className="text-[18px] inline-block -translate-y-2.5">♥</span>
          <span className="text-[30px] inline-block">♥</span>
        </div>
        <img
          src="/logo.png"
          alt="Hugs Are Free logo"
          className="w-[220px] h-[220px] lg:w-[330px] lg:h-[330px] rounded-full object-cover border-4 border-brand-black bg-brand-yellow shadow-[8px_8px_0_rgba(0,0,0,0.12)]"
        />
        <Daisy className="absolute bottom-[16%] right-[16%] w-[54px] h-[54px]" spin />
      </div>
    </section>
  )
}
