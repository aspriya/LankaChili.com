"use client"
import { useEffect, useState } from 'react'

export default function SellPage() {
  const [categories, setCategories] = useState([])
  const [districts, setDistricts] = useState([])
  const [form, setForm] = useState({
    category: '', amountKg: '', pricePerKg: '', district: '', town: '', phone: '', notes: ''
  })
  const [status, setStatus] = useState(null)

  useEffect(() => {
    Promise.all([fetch('/api/categories'), fetch('/api/locations')])
      .then(async ([c, d]) => [await c.json(), await d.json()])
      .then(([c, d]) => { setCategories(c); setDistricts(d) })
  }, [])

  async function submit(e) {
    e.preventDefault()
    setStatus('Submitting...')
    const res = await fetch('/api/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo' },
      body: JSON.stringify({
        category: form.category,
        amountKg: Number(form.amountKg),
        pricePerKg: Number(form.pricePerKg),
        location: { district: form.district, town: form.town },
        phone: form.phone,
        notes: form.notes || undefined,
      })
    })
    if (res.ok) {
      setStatus('Created successfully')
      setForm({ category: '', amountKg: '', pricePerKg: '', district: '', town: '', phone: '', notes: '' })
    } else {
      const j = await res.json().catch(() => null)
      setStatus(j?.error?.message || 'Failed')
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Sell your Chili</h1>
      <form onSubmit={submit} className="grid grid-cols-1 gap-4 rounded-lg border p-4 bg-white">
        <label className="grid gap-1">
          <span className="text-sm">Chili Category</span>
          <select className="border rounded p-2" value={form.category} onChange={(e)=>setForm(f=>({...f,category:e.target.value}))} required>
            <option value="">Select...</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="grid gap-1">
            <span className="text-sm">Amount (kg)</span>
            <input className="border rounded p-2" type="number" min="0" step="0.1" value={form.amountKg} onChange={(e)=>setForm(f=>({...f,amountKg:e.target.value}))} required />
          </label>
          <label className="grid gap-1">
            <span className="text-sm">Price per kg (LKR)</span>
            <input className="border rounded p-2" type="number" min="0" step="1" value={form.pricePerKg} onChange={(e)=>setForm(f=>({...f,pricePerKg:e.target.value}))} required />
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="grid gap-1">
            <span className="text-sm">District</span>
            <select className="border rounded p-2" value={form.district} onChange={(e)=>setForm(f=>({...f,district:e.target.value}))} required>
              <option value="">Select...</option>
              {districts.map(d=> <option key={d} value={d}>{d}</option>)}
            </select>
          </label>
          <label className="grid gap-1">
            <span className="text-sm">Nearest town</span>
            <input className="border rounded p-2" value={form.town} onChange={(e)=>setForm(f=>({...f,town:e.target.value}))} required />
          </label>
        </div>
        <label className="grid gap-1">
          <span className="text-sm">Telephone</span>
          <input className="border rounded p-2" value={form.phone} onChange={(e)=>setForm(f=>({...f,phone:e.target.value}))} required />
        </label>
        <label className="grid gap-1">
          <span className="text-sm">Notes (optional)</span>
          <textarea className="border rounded p-2" value={form.notes} onChange={(e)=>setForm(f=>({...f,notes:e.target.value}))} />
        </label>
        <button className="bg-black text-white rounded px-4 py-2" type="submit">Post Sale</button>
      </form>
      {status && <p className="text-sm text-gray-700">{status}</p>}
    </div>
  )
}
