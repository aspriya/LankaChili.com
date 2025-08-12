import { z } from 'zod'
import { getSupabaseServiceClient } from '@/lib/supabase'
import { getSale as memGet, updateSale as memUpdate, deleteSale as memDelete } from '@/lib/memoryStore'

const updateSchema = z.object({
  category: z.string().min(1).optional(),
  amountKg: z.number().positive().optional(),
  pricePerKg: z.number().positive().optional(),
  location: z.object({ district: z.string().min(1), town: z.string().min(1) }).optional(),
  phone: z.string().min(7).optional(),
  notes: z.string().optional(),
})

function authorized(request) {
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || 'demo'
  return request.headers.get('x-api-key') === apiKey
}

export async function GET(_req, { params }) {
  const { id } = params
  const supabase = getSupabaseServiceClient()
  if (supabase) {
    const { data, error } = await supabase.from('chili_sales').select('*').eq('id', id).single()
    if (error) return Response.json({ error: error.message }, { status: 404 })
    return Response.json(data)
  }
  const sale = memGet(id)
  if (!sale) return new Response(null, { status: 404 })
  return Response.json(sale)
}

export async function PATCH(request, { params }) {
  if (!authorized(request)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = params
  const json = await request.json().catch(() => null)
  const parsed = updateSchema.safeParse(json)
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 })

  const supabase = getSupabaseServiceClient()
  if (supabase) {
    const { data, error } = await supabase.from('chili_sales').update(parsed.data).eq('id', id).select('*').single()
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data)
  }

  const updated = memUpdate(id, parsed.data)
  if (!updated) return new Response(null, { status: 404 })
  return Response.json(updated)
}

export async function DELETE(request, { params }) {
  if (!authorized(request)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = params
  const supabase = getSupabaseServiceClient()
  if (supabase) {
    const { error } = await supabase.from('chili_sales').delete().eq('id', id)
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return new Response(null, { status: 204 })
  }

  const ok = memDelete(id)
  return new Response(null, { status: ok ? 204 : 404 })
}
