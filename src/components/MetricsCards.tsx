import { Activity, AlertTriangle, Clock, Server } from 'lucide-react'

const metrics = [
  {
    title: 'Total Requests',
    value: '1,234',
    change: '+12%',
    icon: Activity,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50'
  },
  {
    title: 'Blocked Requests',
    value: '45',
    change: '+8%',
    icon: AlertTriangle,
    color: 'text-red-500',
    bgColor: 'bg-red-50'
  },
  {
    title: 'Avg. Response Time',
    value: '42ms',
    change: '-5%',
    icon: Clock,
    color: 'text-green-500',
    bgColor: 'bg-green-50'
  },
  {
    title: 'Server Load',
    value: '24%',
    change: '-2%',
    icon: Server,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50'
  }
]

export function MetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <div 
          key={index} 
          className="bg-white p-4 rounded-lg shadow flex items-center"
        >
          <div className={`p-3 rounded-full ${metric.bgColor} ${metric.color} mr-4`}>
            <metric.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">{metric.title}</p>
            <div className="flex items-baseline">
              <p className="text-2xl font-bold mr-2">{metric.value}</p>
              <span className={`text-sm ${metric.change.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>
                {metric.change}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
