import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs"
import { Activity, AlertCircle, Shield } from "lucide-react"
import { TrafficChart } from "./TrafficChart"
import { MetricsCards } from "./MetricsCards"
import { RateLimiter } from "./RateLimiter"
import { AlertLog } from "./AlertLog"

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">DDoS Protection Dashboard</h1>
      </header>
      
      <main className="container mx-auto p-4">
        <MetricsCards />
        
        <Tabs defaultValue="traffic" className="mt-6">
          <TabsList className="flex space-x-2 p-1 bg-gray-100 rounded-lg">
            <TabsTrigger 
              value="traffic" 
              className="flex items-center px-4 py-2 rounded-md data-[state=active]:bg-white data-[state=active]:shadow"
            >
              <Activity className="w-4 h-4 mr-2" />
              Traffic
            </TabsTrigger>
            <TabsTrigger 
              value="alerts" 
              className="flex items-center px-4 py-2 rounded-md data-[state=active]:bg-white data-[state=active]:shadow"
            >
              <AlertCircle className="w-4 h-4 mr-2" />
              Alerts
            </TabsTrigger>
            <TabsTrigger 
              value="rate-limiter" 
              className="flex items-center px-4 py-2 rounded-md data-[state=active]:bg-white data-[state=active]:shadow"
            >
              <Shield className="w-4 h-4 mr-2" />
              Rate Limiter
            </TabsTrigger>
          </TabsList>

          <TabsContent value="traffic" className="mt-4">
            <TrafficChart />
          </TabsContent>
          
          <TabsContent value="alerts" className="mt-4">
            <AlertLog />
          </TabsContent>
          
          <TabsContent value="rate-limiter" className="mt-4">
            <RateLimiter />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
