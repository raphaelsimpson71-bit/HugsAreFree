import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(req: Request) {
  const body = await req.json()
  const { full_name, email, phone, city, message } = body

  if (!full_name?.trim()) return Response.json({ error: 'Full name is required.' }, { status: 400 })
  if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'A valid email is required.' }, { status: 400 })
  }

  if (!isSupabaseConfigured) {
    return Response.json({ error: 'Database not configured yet.' }, { status: 503 })
  }

  const { error } = await supabase.from('members').insert({
    full_name: full_name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone?.trim() || null,
    city: city?.trim() || null,
    message: message?.trim() || null,
  })

  if (error) {
    return Response.json({ error: 'Could not save your registration. Please try again.' }, { status: 500 })
  }

  return Response.json({ success: true })
}
