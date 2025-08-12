"use client"
import { useEffect, useMemo, useState } from 'react'

function monthOptions() {
  const opts = []
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
  const end = new Date(now.getFullYear() + 1, 11, 1) // end of next year
  let cur = new Date(start)
  while (cur <= end) {
    const iso = cur.toISOString().slice(0, 10)
    opts.push({ value: iso, label: cur.toLocaleString(undefined, { month: 'long', year: 'numeric' }) })
    cur.setMonth(cur.getMonth() + 1)
  }
  return opts.filter((o) => new Date(o.value) > now)
}

export default function PredictionForm({ onResult }) {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ category: '', month: '' })
  const [loading, setLoading] = useState(false)
  const months = useMemo(monthOptions, [])

  useEffect(() => {
    fetch('/api/categories').then(r=>r.json()).then(setCategories)
  }, [])

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/predict', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const j = await res.json()
    setLoading(false)
    if (res.ok) onResult(j)
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
      <label className="grid gap-1">
        <span className="text-sm">Chili Category</span>
        <select className="border rounded p-2" value={form.category} onChange={(e)=>setForm(f=>({...f,category:e.target.value}))} required>
          <option value="">Select...</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="text-sm">Future Month</span>
        <select className="border rounded p-2" value={form.month} onChange={(e)=>setForm(f=>({...f,month:e.target.value}))} required>
          <option value="">Select...</option>
          {months.map(m=> <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
      </label>
      <div className="flex items-end">
        <button className="bg-black text-white rounded px-4 py-2 w-full" disabled={loading} type="submit">{loading? 'Predicting...' : 'Predict'}</button>
      </div>
    </form>
  )
}
