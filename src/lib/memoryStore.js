// In-memory fallback store for development if Supabase is not configured
// This helps you run the app without a DB just to demo UI and API responses.

let sales = []
let idCounter = 1

export function storeEnabled() {
  return true
}

export function listSales({ category, district }) {
  let result = sales
  if (category) result = result.filter((s) => s.category === category)
  if (district) result = result.filter((s) => s.location?.district === district)
  return result
}

export function createSale(payload) {
  const now = new Date().toISOString()
  const sale = { id: idCounter++, created_at: now, updated_at: now, ...payload }
  sales.push(sale)
  return sale
}

export function getSale(id) {
  return sales.find((s) => s.id === Number(id)) || null
}

export function updateSale(id, patch) {
  const idx = sales.findIndex((s) => s.id === Number(id))
  if (idx === -1) return null
  sales[idx] = { ...sales[idx], ...patch, updated_at: new Date().toISOString() }
  return sales[idx]
}

export function deleteSale(id) {
  const idx = sales.findIndex((s) => s.id === Number(id))
  if (idx === -1) return false
  sales.splice(idx, 1)
  return true
}
