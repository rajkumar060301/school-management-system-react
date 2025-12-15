import React from 'react'
import { 
  Users, 
  GraduationCap, 
  CheckCircle, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  MessageSquare,
  UserPlus,
  CreditCard,
  ClipboardCheck,
  Bell,
  BookOpen
} from 'lucide-react'

const Dashboard = () => {
  return (
    <div>
      {/* Dashboard Overview Banner */}
      <div className="bg-gradient-to-r from-primary to-accent-yellow px-6 py-8">
        <div className="text-white">
          <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-lg opacity-90">Welcome back, Jahedul Islam! Here's what's happening today.</p>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {/* Total Students Card */}
          <div className="bg-white rounded-lg shadow-card p-6 hover:-translate-y-1 hover:shadow-card-hover transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500 mb-1">Total Students</p>
                <p className="text-3xl font-bold text-neutral-900">1,845</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-accent-green mr-1" />
                  <span className="text-sm text-accent-green font-medium">+12% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Active Teachers Card */}
          <div className="bg-white rounded-lg shadow-card p-6 hover:-translate-y-1 hover:shadow-card-hover transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500 mb-1">Active Teachers</p>
                <p className="text-3xl font-bold text-neutral-900">124</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-accent-green mr-1" />
                  <span className="text-sm text-accent-green font-medium">+5% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-accent-green rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Attendance Today Card */}
          <div className="bg-white rounded-lg shadow-card p-6 hover:-translate-y-1 hover:shadow-card-hover transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500 mb-1">Attendance Today</p>
                <p className="text-3xl font-bold text-neutral-900">94.2%</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-accent-green mr-1" />
                  <span className="text-sm text-accent-green font-medium">+2.1% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Pending Fees Card */}
          <div className="bg-white rounded-lg shadow-card p-6 hover:-translate-y-1 hover:shadow-card-hover transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500 mb-1">Pending Fees</p>
                <p className="text-3xl font-bold text-neutral-900">$48,500</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="h-4 w-4 text-accent-red mr-1" />
                  <span className="text-sm text-accent-red font-medium">-8% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          {/* Attendance Trend Chart */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900">Attendance Trend</h3>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-primary text-white text-sm rounded-md">Weekly</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Monthly</button>
              </div>
            </div>
            <div className="h-64 bg-neutral-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-neutral-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
                <p className="text-neutral-500">Line Chart Placeholder</p>
              </div>
            </div>
          </div>

          {/* Student Enrollment Chart */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900">Student Enrollment Growth</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent-green rounded-full"></div>
                  <span className="text-sm text-neutral-600">Male</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm text-neutral-600">Female</span>
                </div>
              </div>
            </div>
            <div className="h-64 bg-neutral-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-neutral-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
                <p className="text-neutral-500">Bar Chart Placeholder</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Announcements & Events */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900">Announcements & Events</h3>
              <a href="#" className="text-primary text-sm font-medium hover:text-primary-dark">View all</a>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Mid-Term Exams Schedule Released</p>
                  <p className="text-xs text-neutral-500">Oct 15, 2025</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-600">Exam</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Parent-Teacher Conference</p>
                  <p className="text-xs text-neutral-500">Oct 20, 2025</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Event</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Annual Sports Day Registration</p>
                  <p className="text-xs text-neutral-500">Oct 25, 2025</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-600">Event</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Fee Payment Deadline</p>
                  <p className="text-xs text-neutral-500">Oct 30, 2025</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-600">Important</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fee Collection Progress */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-6">Fee Collection Progress</h3>
            <div className="text-center mb-6">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#E5E7EB" strokeWidth="8" fill="none"/>
                  <circle cx="50" cy="50" r="40" stroke="#10B981" strokeWidth="8" fill="none" 
                          strokeDasharray="251.2" strokeDashoffset="47.7" strokeLinecap="round"/>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neutral-900">81%</div>
                    <div className="text-xs text-neutral-500">Collected</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
                <span className="text-sm text-neutral-600">Total Fees</span>
                <span className="font-semibold text-neutral-900">$250,000</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm text-green-600">Collected</span>
                <span className="font-semibold text-green-700">$201,500</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                <span className="text-sm text-orange-600">Pending</span>
                <span className="font-semibold text-orange-700">$48,500</span>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm text-neutral-600 mb-1">
                <span>Collection Status</span>
                <span>81%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-accent-green h-2 rounded-full" style={{width: '81%'}}></div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900">Recent Activities</h3>
              <a href="#" className="text-primary text-sm font-medium hover:text-primary-dark">View all</a>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 pb-4 border-b border-neutral-200">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <UserPlus className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">New Student Enrollment</p>
                  <p className="text-xs text-neutral-500">Sarah Johnson enrolled in Grade 10-A</p>
                  <p className="text-xs text-neutral-400 mt-1">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pb-4 border-b border-neutral-200">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Fee Payment Received</p>
                  <p className="text-xs text-neutral-500">Michael Brown paid $2,500 for Q3 fees</p>
                  <p className="text-xs text-neutral-400 mt-1">3 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pb-4 border-b border-neutral-200">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <ClipboardCheck className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Attendance Updated</p>
                  <p className="text-xs text-neutral-500">Grade 9 attendance marked for today</p>
                  <p className="text-xs text-neutral-400 mt-1">5 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pb-4 border-b border-neutral-200">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">New Communication</p>
                  <p className="text-xs text-neutral-500">Parent meeting request from Emma Davis</p>
                  <p className="text-xs text-neutral-400 mt-1">6 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">New Teacher Onboarded</p>
                  <p className="text-xs text-neutral-500">Dr. James Wilson joined Mathematics dept.</p>
                  <p className="text-xs text-neutral-400 mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
