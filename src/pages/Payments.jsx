import React from 'react'
import { 
  DollarSign, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Plus, 
  FileText, 
  BarChart3 
} from 'lucide-react'

const Payments = () => {
  return (
    <div className="p-6">
      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Total Revenue</p>
              <p className="text-2xl font-bold text-neutral-900">$45,230</p>
              <p className="text-sm text-accent-green">+12.5% from last month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-accent-green" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Pending Payments</p>
              <p className="text-2xl font-bold text-neutral-900">$8,450</p>
              <p className="text-sm text-accent-yellow">23 payments pending</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent-yellow" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Overdue Payments</p>
              <p className="text-2xl font-bold text-neutral-900">$2,340</p>
              <p className="text-sm text-accent-red">8 payments overdue</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-accent-red" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Success Rate</p>
              <p className="text-2xl font-bold text-neutral-900">94.2%</p>
              <p className="text-sm text-accent-green">Payment success rate</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Payment Actions */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-all flex items-center justify-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Record Payment</span>
          </button>
          <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Generate Invoice</span>
          </button>
          <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
            <BarChart3 className="w-5 h-5" />
            <span>Payment Reports</span>
          </button>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="p-6 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-900">Recent Payments</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">All</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Pending</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Completed</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Overdue</button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Payment Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">JS</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">John Smith</div>
                      <div className="text-sm text-neutral-500">Grade 10</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Tuition Fee</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">$1,200</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 15, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Completed</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">View</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent-green rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">MJ</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">Mary Johnson</div>
                      <div className="text-sm text-neutral-500">Grade 9</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Transportation</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">$150</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 14, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">Pending</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">View</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent-yellow rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">RB</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">Robert Brown</div>
                      <div className="text-sm text-neutral-500">Grade 11</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Library Fee</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">$50</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 10, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">Overdue</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Payments
