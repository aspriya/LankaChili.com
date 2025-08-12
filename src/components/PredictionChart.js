"use client"
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function PredictionChart({ result }) {
  if (!result) return null
  const labels = result.history.map(p => `M${p.monthOffset}`)
  const data = {
    labels,
    datasets: [
      {
        label: 'Buy (LKR/kg)',
        data: result.history.map(p => p.buy),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.25)',
        pointBackgroundColor: 'rgb(37, 99, 235)'
      },
      {
        label: 'Sell (LKR/kg)',
        data: result.history.map(p => p.sell),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.25)',
        pointBackgroundColor: 'rgb(239, 68, 68)'
      },
    ],
  }
  const options = { responsive: true, maintainAspectRatio: false }
  return (
    <div className="h-96 lg:h-[28rem]">
      <Line data={data} options={options} />
    </div>
  )
}
