import React from 'react'
import { 
  Bell, 
  AlertTriangle, 
  AlertCircle, 
  Calendar, 
  CheckCircle, 
  Plus 
} from 'lucide-react'

const Notifications = () => {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Notifications</h1>
            <p className="text-neutral-600 mt-1">Stay updated with school activities and alerts</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Filter:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Notifications</option>
                <option>Unread</option>
                <option>Important</option>
                <option>System</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Type:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Types</option>
                <option>Alerts</option>
                <option>Reminders</option>
                <option>Updates</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Notification Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Total Notifications</p>
                <p className="text-2xl font-bold text-neutral-900">156</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Bell className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Unread</p>
                <p className="text-2xl font-bold text-neutral-900">23</p>
              </div>
              <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Important</p>
                <p className="text-2xl font-bold text-neutral-900">8</p>
              </div>
              <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Today</p>
                <p className="text-2xl font-bold text-neutral-900">12</p>
              </div>
              <div className="w-12 h-12 bg-accent-green rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Recent Notifications</h3>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-primary text-white text-sm rounded-md">All</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Unread</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Important</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">System</button>
              </div>
            </div>
          </div>

          <div className="divide-y divide-neutral-200">
            {/* Notification 1 */}
            <div className="p-6 hover:bg-neutral-50 cursor-pointer border-l-4 border-accent-red">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-neutral-900">System Maintenance Alert</p>
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">Critical</span>
                    </div>
                    <p className="text-xs text-neutral-500">5 minutes ago</p>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1">Scheduled system maintenance will begin at 2:00 AM tomorrow. The system will be unavailable for 2 hours.</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">System Alert</span>
                    <span className="text-xs text-neutral-500">All Users</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 2 */}
            <div className="p-6 hover:bg-neutral-50 cursor-pointer border-l-4 border-accent-yellow">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-neutral-900">Fee Payment Reminder</p>
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">Important</span>
                    </div>
                    <p className="text-xs text-neutral-500">1 hour ago</p>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1">Reminder: Quarterly fee payment is due on October 30, 2024. Please ensure timely payment to avoid late fees.</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">Finance</span>
                    <span className="text-xs text-neutral-500">All Parents</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 3 */}
            <div className="p-6 hover:bg-neutral-50 cursor-pointer border-l-4 border-primary">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-neutral-900">New Student Enrollment</p>
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-600">Update</span>
                    </div>
                    <p className="text-xs text-neutral-500">2 hours ago</p>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1">Sarah Johnson has been enrolled in Grade 10-A. Welcome to our school community!</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">Admissions</span>
                    <span className="text-xs text-neutral-500">Administration</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 4 */}
            <div className="p-6 hover:bg-neutral-50 cursor-pointer border-l-4 border-accent-green">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-neutral-900">Exam Results Published</p>
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Success</span>
                    </div>
                    <p className="text-xs text-neutral-500">3 hours ago</p>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1">Chemistry quiz results for Grade 11-A have been published. Students can view their scores in the portal.</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">Examinations</span>
                    <span className="text-xs text-neutral-500">Grade 11-A Students</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification 5 */}
            <div className="p-6 hover:bg-neutral-50 cursor-pointer border-l-4 border-neutral-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-neutral-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-neutral-900">Parent-Teacher Conference</p>
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-neutral-100 text-neutral-600">Event</span>
                    </div>
                    <p className="text-xs text-neutral-500">1 day ago</p>
                  </div>
                  <p className="text-sm text-neutral-600 mt-1">Parent-Teacher Conference is scheduled for October 20, 2024. Please book your appointment slots.</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">Events</span>
                    <span className="text-xs text-neutral-500">All Parents</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-neutral-500">
                Showing 1 to 5 of 156 notifications
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Previous</button>
                <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">1</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">2</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">3</button>
                <span className="px-2 text-sm text-neutral-500">...</span>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">32</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications
