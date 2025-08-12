import { z } from 'zod'
import { predictPrices } from '@/lib/predictor'

const bodySchema = z.object({
  category: z.string().min(1),
  month: z.string().refine((v) => !Number.isNaN(Date.parse(v)), 'Invalid date'),
})

export async function POST(request) {
  const json = await request.json().catch(() => null)
  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const data = await predictPrices(parsed.data)
  return Response.json(data)
}
