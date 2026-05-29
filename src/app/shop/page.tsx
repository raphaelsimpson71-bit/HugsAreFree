import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import { supabase, isSupabaseConfigured, type Product } from '@/lib/supabase'

export const metadata: Metadata = {
  title: 'Shop | Hugs Are Free',
  description: 'Shop Hugs Are Free merch — tees, hoodies, stickers and more.',
}

const PLACEHOLDER_PRODUCTS: Product[] = [
  { id: '1', name: 'Classic Tee', price: 24.99, image_url: '', buy_url: '', category: 'apparel', active: true },
  { id: '2', name: 'Hugs Hoodie', price: 44.99, image_url: '', buy_url: '', category: 'apparel', active: true },
  { id: '3', name: 'Sticker Pack', price: 6.99, image_url: '', buy_url: '', category: 'accessories', active: true },
  { id: '4', name: 'Tie-Dye Tee', price: 29.99, image_url: '', buy_url: '', category: 'apparel', active: true },
]

async function getAllProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) return PLACEHOLDER_PRODUCTS
  const { data, error } = await supabase.from('products').select('*').eq('active', true)
  if (error || !data || data.length === 0) return PLACEHOLDER_PRODUCTS
  return data as Product[]
}

export default async function ShopPage() {
  const products = await getAllProducts()

  return (
    <div>
      <PageHero title="Shop Merch" subtitle="Wear the movement. Spread the love." tone="pink" />

      <section className="bg-brand-cream py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden border-2 border-transparent hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-all">
                <div className="aspect-square bg-gradient-to-br from-[#f4f1ea] to-[#e6e0d3] flex items-center justify-center text-[60px]">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    '👕'
                  )}
                </div>
                <div className="p-4 text-center">
                  <p className="font-extrabold text-brand-black text-sm mb-1">{product.name}</p>
                  {product.category && (
                    <p className="text-xs text-brand-black/40 uppercase tracking-widest mb-2">{product.category}</p>
                  )}
                  <span className="inline-block bg-brand-pink text-white text-xs font-extrabold px-3.5 py-1 rounded-full">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.buy_url ? (
                    <a
                      href={product.buy_url}
                      target={product.buy_url.startsWith('http') ? '_blank' : undefined}
                      rel={product.buy_url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="mt-3 block bg-brand-black text-white font-extrabold uppercase tracking-[0.06em] text-xs py-2 px-4 rounded-full hover:-translate-y-0.5 transition-all"
                    >
                      Buy Now
                    </a>
                  ) : (
                    <p className="mt-3 text-xs text-brand-black/40 uppercase tracking-widest">Coming Soon</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
