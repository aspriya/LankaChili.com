import { z } from 'zod'
import { getSupabaseServiceClient } from '@/lib/supabase'
import { listSales as memList, createSale as memCreate } from '@/lib/memoryStore'

const createSchema = z.object({
  category: z.string().min(1),
  amountKg: z.number().positive(),
  pricePerKg: z.number().positive(),
  location: z.object({ district: z.string().min(1), town: z.string().min(1) }),
  phone: z.string().min(7),
  notes: z.string().optional(),
})

function authorized(request) {
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || 'demo'
  return request.headers.get('x-api-key') === apiKey
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || undefined
  const district = searchParams.get('district') || undefined

  const supabase = getSupabaseServiceClient()
  if (supabase) {
    let query = supabase.from('chili_sales').select('*').order('created_at', { ascending: false })
    if (category) query = query.eq('category', category)
    if (district) query = query.eq('location->>district', district)
    const { data, error } = await query
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data)
  }

  const data = memList({ category, district })
  return Response.json(data)
}

export async function POST(request) {
  if (!authorized(request)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const json = await request.json().catch(() => null)
  const parsed = createSchema.safeParse(json)
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 })

  const supabase = getSupabaseServiceClient()
  if (supabase) {
    const { data, error } = await supabase.from('chili_sales').insert(parsed.data).select('*').single()
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data, { status: 201 })
  }

  const created = memCreate(parsed.data)
  return Response.json(created, { status: 201 })
}
