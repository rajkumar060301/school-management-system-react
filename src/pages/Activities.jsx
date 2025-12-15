import React from 'react'
import { 
  Calendar, 
  Users, 
  Clock, 
  Star, 
  Plus, 
  Filter,
  Search,
  MapPin,
  Award,
  BookOpen
} from 'lucide-react'

const Activities = () => {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Activities</h1>
            <p className="text-neutral-600 mt-1">Manage school activities and events</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Filter:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Activities</option>
                <option>Academic</option>
                <option>Sports</option>
                <option>Cultural</option>
                <option>Social</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Status:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Status</option>
                <option>Upcoming</option>
                <option>Ongoing</option>
                <option>Completed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Activity Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Total Activities</p>
                <p className="text-2xl font-bold text-neutral-900">47</p>
                <p className="text-sm text-accent-green">This semester</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Active Events</p>
                <p className="text-2xl font-bold text-neutral-900">12</p>
                <p className="text-sm text-accent-green">Currently running</p>
              </div>
              <div className="w-12 h-12 bg-accent-green rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Participants</p>
                <p className="text-2xl font-bold text-neutral-900">1,234</p>
                <p className="text-sm text-accent-yellow">Total registrations</p>
              </div>
              <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Upcoming</p>
                <p className="text-2xl font-bold text-neutral-900">8</p>
                <p className="text-sm text-accent-red">This week</p>
              </div>
              <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Activity Management Actions */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Activity Management</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-all flex items-center justify-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Create Activity</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Schedule Event</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filter Activities</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Search Events</span>
            </button>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-900">Upcoming Events</h3>
              <button className="text-primary hover:text-primary-dark text-sm">View All</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Science Fair 2024</h4>
                  <p className="text-sm text-neutral-600">March 15, 2024 • 9:00 AM</p>
                  <p className="text-sm text-neutral-500">Main Auditorium</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Academic</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-accent-green rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Sports Day</h4>
                  <p className="text-sm text-neutral-600">March 20, 2024 • 8:00 AM</p>
                  <p className="text-sm text-neutral-500">Sports Complex</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-600">Sports</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-accent-yellow rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Book Fair</h4>
                  <p className="text-sm text-neutral-600">March 25, 2024 • 10:00 AM</p>
                  <p className="text-sm text-neutral-500">Library</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-600">Cultural</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-900">Recent Activities</h3>
              <button className="text-primary hover:text-primary-dark text-sm">View All</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-accent-red rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Parent-Teacher Meeting</h4>
                  <p className="text-sm text-neutral-600">March 10, 2024 • Completed</p>
                  <p className="text-sm text-neutral-500">120 parents attended</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Completed</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Field Trip</h4>
                  <p className="text-sm text-neutral-600">March 8, 2024 • Completed</p>
                  <p className="text-sm text-neutral-500">Museum visit</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Completed</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-lg">
                <div className="w-12 h-12 bg-accent-yellow rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">Talent Show</h4>
                  <p className="text-sm text-neutral-600">March 5, 2024 • Completed</p>
                  <p className="text-sm text-neutral-500">Cultural event</p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Completed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Calendar */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Activity Calendar</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">Month</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Week</button>
              <button className="px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 rounded-md">Day</button>
            </div>
          </div>
          <div className="bg-neutral-100 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <Calendar className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
              <p className="text-neutral-500">Activity Calendar</p>
              <p className="text-sm text-neutral-400">Interactive calendar view will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Activities
