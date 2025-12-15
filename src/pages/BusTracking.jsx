import React from 'react'
import { 
  Bus, 
  Users, 
  Clock, 
  AlertTriangle, 
  MapPin 
} from 'lucide-react'

const BusTracking = () => {
  return (
    <div className="p-6">
      {/* Bus Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Active Buses</p>
              <p className="text-2xl font-bold text-neutral-900">8</p>
              <p className="text-sm text-accent-green">Currently running</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Bus className="w-6 h-6 text-accent-green" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Students on Board</p>
              <p className="text-2xl font-bold text-neutral-900">156</p>
              <p className="text-sm text-primary">Across all routes</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Delayed Buses</p>
              <p className="text-2xl font-bold text-neutral-900">2</p>
              <p className="text-sm text-accent-yellow">Running late</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent-yellow" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Maintenance Due</p>
              <p className="text-2xl font-bold text-neutral-900">1</p>
              <p className="text-sm text-accent-red">Requires attention</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-accent-red" />
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Live Bus Locations</h3>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">All Routes</button>
            <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Route 1</button>
            <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Route 2</button>
            <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Route 3</button>
          </div>
        </div>
        <div className="bg-neutral-100 rounded-lg h-96 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
            <p className="text-neutral-500">Interactive Map View</p>
            <p className="text-sm text-neutral-400">Real-time bus tracking will be displayed here</p>
          </div>
        </div>
      </div>

      {/* Bus List */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="p-6 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-900">Bus Status</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">All</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Running</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Stopped</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Delayed</button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Bus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Route</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Driver</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Students</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">ETA</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">B1</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">Bus #001</div>
                      <div className="text-sm text-neutral-500">Capacity: 50</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Downtown Route</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Mike Johnson</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">32/50</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">On Time</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">8:15 AM</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">Track</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent-green rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">B2</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">Bus #002</div>
                      <div className="text-sm text-neutral-500">Capacity: 45</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Suburban Route</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Sarah Wilson</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">28/45</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">Delayed</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">8:25 AM</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">Track</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent-yellow rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">B3</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">Bus #003</div>
                      <div className="text-sm text-neutral-500">Capacity: 40</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Rural Route</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">David Brown</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">35/40</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">On Time</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">8:10 AM</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">Track</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BusTracking
