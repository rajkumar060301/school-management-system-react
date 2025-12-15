import React from 'react'
import { 
  MessageSquare, 
  CheckCircle, 
  Users, 
  Clock, 
  Plus, 
  Calendar, 
  Users2, 
  BarChart3 
} from 'lucide-react'

const Alert = () => {
  return (
    <div className="p-6">
      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Messages Sent</p>
              <p className="text-2xl font-bold text-neutral-900">1,247</p>
              <p className="text-sm text-accent-green">This month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Delivery Rate</p>
              <p className="text-2xl font-bold text-neutral-900">98.5%</p>
              <p className="text-sm text-accent-green">Successful delivery</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-accent-green" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Active Recipients</p>
              <p className="text-2xl font-bold text-neutral-900">1,156</p>
              <p className="text-sm text-accent-yellow">Parents & Students</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-accent-yellow" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Pending Messages</p>
              <p className="text-2xl font-bold text-neutral-900">23</p>
              <p className="text-sm text-accent-red">Awaiting delivery</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent-red" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-all flex items-center justify-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Send Alert</span>
          </button>
          <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Schedule Message</span>
          </button>
          <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
            <Users2 className="w-5 h-5" />
            <span>Bulk Message</span>
          </button>
          <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
            <BarChart3 className="w-5 h-5" />
            <span>Message Templates</span>
          </button>
        </div>
      </div>

      {/* Message Composition */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Compose Message</h3>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Recipients</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Parents</option>
                <option>Specific Grade</option>
                <option>Specific Class</option>
                <option>Individual Students</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Message Type</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>General Announcement</option>
                <option>Emergency Alert</option>
                <option>Event Reminder</option>
                <option>Payment Reminder</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Subject</label>
            <input type="text" placeholder="Enter message subject..." className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Message</label>
            <textarea rows="4" placeholder="Type your message here..." className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"></textarea>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-neutral-300 text-primary focus:ring-primary" />
                <span className="ml-2 text-sm text-neutral-700">Send via SMS</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-neutral-300 text-primary focus:ring-primary" />
                <span className="ml-2 text-sm text-neutral-700">Send via Email</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-neutral-300 text-primary focus:ring-primary" />
                <span className="ml-2 text-sm text-neutral-700">Send via App</span>
              </label>
            </div>
            <div className="flex space-x-3">
              <button className="border border-neutral-300 text-neutral-700 px-4 py-2 rounded-md hover:bg-neutral-50 transition-all">
                Save Draft
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-all">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Message History */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="p-6 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-900">Recent Messages</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">All</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Sent</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Drafts</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Scheduled</button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Recipients</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-neutral-900">School Holiday Notice</div>
                  <div className="text-sm text-neutral-500">Winter break announcement</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">General Announcement</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">1,156 parents</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Delivered</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 15, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">View</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-neutral-900">Payment Due Reminder</div>
                  <div className="text-sm text-neutral-500">Monthly fee payment</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Payment Reminder</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">234 parents</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">Pending</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 14, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-primary hover:text-primary-dark">View</button>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-neutral-900">Science Fair Update</div>
                  <div className="text-sm text-neutral-500">Event details and timing</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Event Reminder</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 10 parents</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Delivered</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">Dec 12, 2023</td>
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

export default Alert
