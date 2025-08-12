"use client"
import { useEffect, useMemo, useState } from 'react'

export default function SalesPage() {
  const [categories, setCategories] = useState([])
  const [districts, setDistricts] = useState([])
  const [filters, setFilters] = useState({ category: '', district: '' })
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Promise.all([fetch('/api/categories'), fetch('/api/locations')])
      .then(async ([c, d]) => [await c.json(), await d.json()])
      .then(([c, d]) => { setCategories(c); setDistricts(d) })
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.category) params.set('category', filters.category)
    if (filters.district) params.set('district', filters.district)
    setLoading(true)
    fetch('/api/sales?' + params.toString())
      .then(r => r.json())
      .then(setSales)
      .finally(() => setLoading(false))
  }, [filters])

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Chili Listings</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="grid gap-1">
          <span className="text-sm">Chili Category</span>
          <select className="border rounded p-2" value={filters.category} onChange={(e)=>setFilters(f=>({...f,category:e.target.value}))}>
            <option value="">All</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="text-sm">District</span>
          <select className="border rounded p-2" value={filters.district} onChange={(e)=>setFilters(f=>({...f,district:e.target.value}))}>
            <option value="">All</option>
            {districts.map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
        <div className="flex items-end"><button className="border rounded px-4 py-2" onClick={()=>setFilters({category:'',district:''})}>Reset</button></div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sales.map((s)=> (
            <article key={s.id} className="border rounded-lg p-4 bg-white">
              <header className="flex items-center justify-between">
                <h3 className="font-medium">{s.category}</h3>
                <span className="text-xs text-gray-500">{new Date(s.created_at || s.updated_at || Date.now()).toLocaleDateString()}</span>
              </header>
              <div className="mt-2 text-sm space-y-1 text-gray-800">
                <p><span className="text-gray-500">Amount:</span> {s.amountKg} kg</p>
                <p><span className="text-gray-500">Price/kg:</span> LKR {s.pricePerKg}</p>
                <p><span className="text-gray-500">Location:</span> {s.location?.district}, {s.location?.town}</p>
                <p><span className="text-gray-500">Phone:</span> {s.phone}</p>
                {s.notes && <p className="text-gray-700">{s.notes}</p>}
              </div>
            </article>
          ))}
          {sales.length===0 && <p className="text-sm text-gray-600">No results</p>}
        </div>
      )}
    </div>
  )
}
