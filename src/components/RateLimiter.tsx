import { useState } from 'react'
import { Shield, Zap, RotateCcw, AlertTriangle } from 'lucide-react'

export function RateLimiter() {
  const [maxRequests, setMaxRequests] = useState(100)
  const [timeWindow, setTimeWindow] = useState(60)
  const [isActive, setIsActive] = useState(true)
  const [logs, setLogs] = useState<Array<{time: string, message: string, type: string}>>([])

  const simulateRequest = (count = 1) => {
    const newLogs = []
    for (let i = 0; i < count; i++) {
      const isBlocked = Math.random() > 0.7
      newLogs.push({
        time: new Date().toLocaleTimeString(),
        message: isBlocked 
          ? `Request from 192.168.1.${Math.floor(Math.random() * 255)} blocked` 
          : `Request from 192.168.1.${Math.floor(Math.random() * 255)} allowed`,
        type: isBlocked ? 'error' : 'success'
      })
    }
    setLogs(prev => [...prev, ...newLogs].slice(-50))
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Rate Limiter</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Requests</label>
          <input
            type="number"
            value={maxRequests}
            onChange={(e) => setMaxRequests(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time Window (seconds)</label>
          <input
            type="number"
            value={timeWindow}
            onChange={(e) => setTimeWindow(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="flex items-end">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`px-4 py-2 rounded-md flex-1 flex items-center justify-center ${
              isActive 
                ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {isActive ? 'Disable' : 'Enable'}
          </button>
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex space-x-2">
          <button
            onClick={() => simulateRequest(1)}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 flex items-center"
          >
            <Zap className="w-4 h-4 mr-2" />
            Simulate Request
          </button>
          <button
            onClick={() => simulateRequest(50)}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 flex items-center"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Simulate Attack (50 req)
          </button>
          <button
            onClick={() => setLogs([])}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center ml-auto"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear Logs
          </button>
        </div>
      </div>
      
      <div className="h-64 overflow-y-auto border rounded-md">
        {logs.map((log, index) => (
          <div 
            key={index} 
            className={`p-2 text-sm border-b ${
              log.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-white'
            }`}
          >
            <span className="text-gray-500 mr-2">[{log.time}]</span>
            {log.message}
          </div>
        ))}
        {logs.length === 0 && (
          <div className="p-4 text-center text-gray-500">
            No logs yet. Click "Simulate Request" to start.
          </div>
        )}
      </div>
    </div>
  )
}
