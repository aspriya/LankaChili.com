"use client"
import Image from "next/image";
import PredictionForm from "@/components/PredictionForm";
import PredictionChart from "@/components/PredictionChart";
import { useEffect, useState } from "react";

export default function Home() {
  const [result, setResult] = useState(null)
  const [recent, setRecent] = useState([])

  useEffect(() => {
    // Load recent listings (limit 8 by client-side)
    fetch('/api/sales')
      .then(r=>r.json())
      .then((list)=> setRecent(Array.isArray(list) ? list.slice(0,8) : []))
  }, [])

  return (
    <div className="font-sans min-h-screen">
      <main className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Sri Lanka’s Chili Price Intelligence</h1>
            <p className="text-lg text-gray-700 max-w-2xl">Predict future buy and sell prices, discover the latest listings, and connect with farmers and buyers nationwide.</p>
            <div className="flex gap-3">
              <a className="rounded-md px-4 py-2 bg-black text-white hover:bg-black/90" href="#prediction">Predict Prices</a>
              <a className="rounded-md px-4 py-2 border hover:bg-gray-50" href="/sales">Browse Listings</a>
            </div>
          </div>
          <div className="rounded-xl border p-6 bg-white">
            <div className="text-sm text-gray-500 mb-3">Quick Prediction</div>
            <PredictionForm onResult={setResult} />
          </div>
        </section>

        {/* Prediction */}
        <section id="prediction" className="space-y-4">
          <h2 className="text-xl font-semibold">Price Prediction</h2>
          {result ? (
            <div className="grid grid-cols-1 gap-4 rounded-lg border p-4 bg-white">
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-sm">
                  <div className="text-gray-500">Category</div>
                  <div className="font-medium">{result.category}</div>
                </div>
                <div className="text-sm">
                  <div className="text-gray-500">Month</div>
                  <div className="font-medium">{new Date(result.month).toLocaleString(undefined,{month:'long',year:'numeric'})}</div>
                </div>
                <div className="text-sm">
                  <div className="text-gray-500">Predicted Buy</div>
                  <div className="font-semibold">LKR {result.prediction.buy}</div>
                </div>
                <div className="text-sm">
                  <div className="text-gray-500">Predicted Sell</div>
                  <div className="font-semibold">LKR {result.prediction.sell}</div>
                </div>
              </div>
              <PredictionChart result={result} />
            </div>
          ) : (
            <p className="text-gray-700">Select a category and month above to see the forecasted prices and recent trend.</p>
          )}
        </section>

        {/* Recent Listings */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Listings</h2>
            <a className="text-sm text-black/70 hover:underline" href="/sales">View all</a>
          </div>
          {recent.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {recent.map((s) => (
                <article key={s.id} className="border rounded-lg p-4 bg-white">
                  <header className="flex items-center justify-between">
                    <h3 className="font-medium">{s.category}</h3>
                    <span className="text-xs text-gray-500">{new Date(s.created_at || s.updated_at || Date.now()).toLocaleDateString()}</span>
                  </header>
                  <div className="mt-2 text-sm space-y-1 text-gray-800">
                    <p><span className="text-gray-500">Amount:</span> {s.amountKg} kg</p>
                    <p><span className="text-gray-500">Price/kg:</span> LKR {s.pricePerKg}</p>
                    <p><span className="text-gray-500">Location:</span> {s.location?.district}, {s.location?.town}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-gray-700">No recent listings yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}
