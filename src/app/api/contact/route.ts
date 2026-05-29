import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export async function POST(req: Request) {
  const body = await req.json()
  const { name, email, subject, message } = body

  if (!name?.trim()) return Response.json({ error: 'Your name is required.' }, { status: 400 })
  if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'A valid email is required.' }, { status: 400 })
  }
  if (!message?.trim()) return Response.json({ error: 'A message is required.' }, { status: 400 })

  if (!isSupabaseConfigured) {
    return Response.json({ error: 'Database not configured yet.' }, { status: 503 })
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject?.trim() || null,
    message: message.trim(),
  })

  if (error) {
    return Response.json({ error: 'Could not send your message. Please try again.' }, { status: 500 })
  }

  return Response.json({ success: true })
}
