import Link from 'next/link'
import { supabase, isSupabaseConfigured, type Product } from '@/lib/supabase'

const PLACEHOLDER_PRODUCTS: (Product & { emoji?: string })[] = [
  { id: '1', name: 'Classic Tee', price: 24.99, image_url: '', buy_url: '/shop', category: 'apparel', active: true, emoji: '👕' },
  { id: '2', name: 'Hugs Hoodie', price: 44.99, image_url: '', buy_url: '/shop', category: 'apparel', active: true, emoji: '🧥' },
  { id: '3', name: 'Sticker Pack', price: 6.99, image_url: '', buy_url: '/shop', category: 'accessories', active: true, emoji: '🏷️' },
  { id: '4', name: 'Tie-Dye Tee', price: 29.99, image_url: '', buy_url: '/shop', category: 'apparel', active: true, emoji: '🌈' },
]

async function getProducts(): Promise<(Product & { emoji?: string })[]> {
  if (!isSupabaseConfigured) return PLACEHOLDER_PRODUCTS
  const { data, error } = await supabase.from('products').select('*').eq('active', true).limit(4)
  if (error || !data || data.length === 0) return PLACEHOLDER_PRODUCTS
  return data as Product[]
}

const TORN_TOP =
  'polygon(0 100%,3% 30%,7% 90%,11% 20%,16% 85%,21% 35%,26% 95%,31% 25%,36% 80%,42% 30%,47% 90%,52% 20%,58% 85%,63% 35%,68% 95%,73% 25%,79% 88%,84% 30%,89% 92%,94% 28%,98% 85%,100% 40%,100% 100%)'
const TORN_BOTTOM =
  'polygon(0 0,3% 70%,7% 10%,11% 80%,16% 15%,21% 65%,26% 5%,31% 75%,36% 20%,42% 70%,47% 10%,52% 80%,58% 15%,63% 65%,68% 5%,73% 75%,79% 12%,84% 70%,89% 8%,94% 72%,98% 15%,100% 60%,100% 0)'

export default async function FeaturedMerch() {
  const products = await getProducts()

  return (
    <section id="shop" className="relative bg-brand-black text-white py-14 my-[30px]">
      {/* torn edges */}
      <div className="absolute left-0 right-0 -top-[18px] h-[22px] bg-brand-black" style={{ clipPath: TORN_TOP }} />
      <div className="absolute left-0 right-0 -bottom-[18px] h-[22px] bg-brand-black" style={{ clipPath: TORN_BOTTOM }} />

      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex items-center justify-between mb-[34px]">
          <h2 className="flex-1 text-center text-[24px] md:text-[34px] font-black uppercase tracking-[0.02em]">
            Featured Merch
          </h2>
          <Link
            href="/shop"
            className="bg-brand-pink text-white px-5 py-[9px] rounded-full text-[11px] font-extrabold tracking-[0.06em] uppercase hover:-translate-y-0.5 hover:brightness-110 transition-all"
          >
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-[18px]">
          {products.map((product) => {
            const href = product.buy_url || '/shop'
            const isExternal = href.startsWith('http')
            return (
              <a
                key={product.id}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group bg-white text-brand-black rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-all block"
              >
                <div className="aspect-square bg-gradient-to-br from-[#f4f1ea] to-[#e6e0d3] flex items-center justify-center text-[60px]">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    product.emoji ?? '👕'
                  )}
                </div>
                <div className="p-3.5 pb-[18px] text-center">
                  <div className="text-sm font-extrabold mb-2">{product.name}</div>
                  <span className="inline-block bg-brand-pink text-white text-xs font-extrabold px-3.5 py-1 rounded-full mb-2">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-brand-black/40 group-hover:text-brand-pink transition-colors">
                    Shop Now →
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
