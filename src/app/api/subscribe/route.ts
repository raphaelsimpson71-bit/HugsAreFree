import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(req: Request) {
  const body = await req.json()
  const email = (body.email ?? '').trim().toLowerCase()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'A valid email is required.' }, { status: 400 })
  }

  if (!isSupabaseConfigured) {
    return Response.json({ error: 'Database not configured yet.' }, { status: 503 })
  }

  const { error } = await supabase.from('subscribers').insert({ email })

  if (error) {
    if (error.code === '23505') {
      return Response.json({ error: 'This email is already subscribed.' }, { status: 409 })
    }
    return Response.json({ error: 'Could not save your subscription. Please try again.' }, { status: 500 })
  }

  return Response.json({ success: true })
}
