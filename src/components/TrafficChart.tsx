import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState, useEffect } from 'react'

const generateData = () => {
  const now = Date.now()
  return Array.from({ length: 30 }, (_, i) => ({
    time: new Date(now - (29 - i) * 2000).toLocaleTimeString(),
    legitimate: Math.floor(Math.random() * 100) + 20,
    suspicious: Math.random() > 0.7 ? Math.floor(Math.random() * 50) + 5 : 0
  }))
}

export function TrafficChart() {
  const [data, setData] = useState(generateData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1), {
          time: new Date().toLocaleTimeString(),
          legitimate: Math.floor(Math.random() * 100) + 20,
          suspicious: Math.random() > 0.7 ? Math.floor(Math.random() * 50) + 5 : 0
        }]
        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Real-time Traffic</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="legitimate" 
              name="Legitimate" 
              stroke="#4f46e5" 
              fill="#818cf8" 
              fillOpacity={0.3} 
            />
            <Area 
              type="monotone" 
              dataKey="suspicious" 
              name="Suspicious" 
              stroke="#ef4444" 
              fill="#fca5a5" 
              fillOpacity={0.3} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
