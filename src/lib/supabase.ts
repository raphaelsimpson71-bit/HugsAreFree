import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

function isValidHttpUrl(str: string) {
  try {
    const url = new URL(str)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export const isSupabaseConfigured = isValidHttpUrl(supabaseUrl) && !!supabaseAnonKey

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as ReturnType<typeof createClient>)

export type Subscriber = { id: string; email: string; created_at: string }
export type Member = {
  id: string
  full_name: string
  email: string
  phone?: string
  city?: string
  interests?: string[]
  message?: string
  created_at: string
}
export type ContactMessage = {
  id: string
  name: string
  email: string
  subject?: string
  message: string
  created_at: string
}
export type Product = {
  id: string
  name: string
  price: number
  image_url?: string
  buy_url?: string
  category?: string
  active: boolean
}
