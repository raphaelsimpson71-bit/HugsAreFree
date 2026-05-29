import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative bg-brand-black text-white pt-14 pb-[26px]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-9 mb-10">
          <div>
            <img
              src="/logo.png"
              alt="Hugs Are Free"
              className="w-14 h-14 rounded-full object-cover bg-brand-yellow border-2 border-white mb-3.5"
            />
            <p className="text-[13px] leading-[1.6] text-white/55 mb-[18px]">
              A movement of kindness.
              <br />
              A culture of care.
            </p>
            <div className="flex gap-2.5">
              {['IG', 'TK', 'X'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 rounded-full border-[1.5px] border-white/30 flex items-center justify-center text-[11px] font-extrabold text-white hover:bg-brand-pink hover:border-brand-pink hover:-translate-y-0.5 transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black tracking-[0.1em] uppercase text-brand-yellow mb-4">Explore</h4>
            <ul className="flex flex-col gap-[9px]">
              <li><Link href="/about" className="text-[13px] text-white/60 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/get-involved" className="text-[13px] text-white/60 hover:text-white transition-colors">Get Involved</Link></li>
              <li><Link href="/resources" className="text-[13px] text-white/60 hover:text-white transition-colors">Resources</Link></li>
              <li><Link href="/shop" className="text-[13px] text-white/60 hover:text-white transition-colors">Shop Merch</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black tracking-[0.1em] uppercase text-brand-yellow mb-4">Support</h4>
            <ul className="flex flex-col gap-[9px]">
              <li><Link href="/resources" className="text-[13px] text-white/60 hover:text-white transition-colors">Mental Health Resources</Link></li>
              <li><Link href="/resources" className="text-[13px] text-white/60 hover:text-white transition-colors">Crisis Support</Link></li>
              <li><Link href="/contact" className="text-[13px] text-white/60 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black tracking-[0.1em] uppercase text-brand-yellow mb-4">Legal</h4>
            <ul className="flex flex-col gap-[9px]">
              <li><Link href="/privacy" className="text-[13px] text-white/60 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-[13px] text-white/60 hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <span className="font-marker absolute right-10 bottom-[60px] text-[40px] text-brand-green rotate-12 select-none">♥</span>

        <div className="border-t border-white/10 pt-[22px] text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} Hugs Are Free. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
