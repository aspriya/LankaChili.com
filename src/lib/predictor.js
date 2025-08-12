// Simple prediction mock + optional external API call
export async function predictPrices({ category, month }) {
  // If external AI API is configured, call it
  const apiUrl = process.env.AI_PREDICT_API_URL
  const apiKey = process.env.AI_PREDICT_API_KEY
  if (apiUrl && apiKey) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ category, month }),
        // 10s timeout via AbortController could be added
      })
      if (res.ok) {
        const data = await res.json()
        return normalizePrediction(data)
      }
    } catch (e) {
      // fall back to mock
    }
  }

  // Fallback mock prediction using seeded PRNG by category + month
  const seed = hashCode(`${category}-${month}`)
  const rng = mulberry32(seed)
  const monthsAhead = monthsDiffFromNow(month)
  const points = []
  const baseBuy = 900 + Math.floor(rng() * 400) // LKR/kg baseline
  const baseSell = baseBuy + 100 + Math.floor(rng() * 200)
  for (let i = Math.max(1, monthsAhead - 5); i <= monthsAhead; i++) {
    const noise = (rng() - 0.5) * 60
    const seasonal = Math.sin(i / 1.5) * 40
    points.push({
      monthOffset: i,
      buy: Math.max(400, Math.round(baseBuy + seasonal + noise)),
      sell: Math.max(500, Math.round(baseSell + seasonal + noise)),
    })
  }
  const final = points[points.length - 1]
  return {
    category,
    month,
    prediction: { buy: final.buy, sell: final.sell },
    history: points,
  }
}

function normalizePrediction(data) {
  // Ensure the response shape we use
  return {
    category: data.category,
    month: data.month,
    prediction: {
      buy: data.prediction?.buy,
      sell: data.prediction?.sell,
    },
    history: Array.isArray(data.history) ? data.history : [],
  }
}

function monthsDiffFromNow(targetMonthISO) {
  const now = new Date()
  const target = new Date(targetMonthISO)
  const years = target.getFullYear() - now.getFullYear()
  const months = target.getMonth() - now.getMonth()
  return years * 12 + months + 1 // include current to target
}

function hashCode(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return hash >>> 0
}

function mulberry32(a) {
  return function () {
    var t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
