import { useState, useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

const generateAlert = () => {
  const types = ['high', 'medium', 'low']
  const messages = [
    'High volume of requests detected from 192.168.1.1',
    'Suspicious user agent detected',
    'Possible SQL injection attempt',
    'Rate limit exceeded for 192.168.1.2',
    'Unusual traffic pattern detected'
  ]
  
  return {
    id: Date.now(),
    type: types[Math.floor(Math.random() * types.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    time: new Date().toISOString()
  }
}

export function AlertLog() {
  const [alerts, setAlerts] = useState<Array<{
    id: number
    type: string
    message: string
    time: string
  }>>([])

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setAlerts(prev => [generateAlert(), ...prev].slice(0, 50))
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const removeAlert = (id: number) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Security Alerts</h2>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No alerts to display
          </div>
        ) : (
          alerts.map(alert => (
            <div 
              key={alert.id}
              className={`p-3 rounded-md flex items-start ${
                alert.type === 'high' ? 'bg-red-50 border-l-4 border-red-500' :
                alert.type === 'medium' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
                'bg-blue-50 border-l-4 border-blue-500'
              }`}
            >
              <AlertTriangle className={`w-5 h-5 mt-0.5 mr-3 ${
                alert.type === 'high' ? 'text-red-500' :
                alert.type === 'medium' ? 'text-yellow-500' : 'text-blue-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm font-medium">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(alert.time).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => removeAlert(alert.id)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
