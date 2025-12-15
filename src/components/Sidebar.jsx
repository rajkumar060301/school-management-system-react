import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  User, 
  CreditCard, 
  Bus, 
  FileText, 
  Calendar, 
  Bell, 
  MessageSquare 
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const navigationItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/students', icon: Users, label: 'Students' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/payments', icon: CreditCard, label: 'Payments' },
    { path: '/bus-tracking', icon: Bus, label: 'Bus Tracking' },
    { path: '/grades', icon: FileText, label: 'Grades' },
    { path: '/activities', icon: Calendar, label: 'Activities' },
    { path: '/notifications', icon: Bell, label: 'Notifications' },
    { path: '/alert', icon: MessageSquare, label: 'Alert' }
  ]

  return (
    <div className="w-64 bg-white border-r border-neutral-200 flex flex-col">
      {/* Logo Area */}
      <div className="p-6 border-b border-neutral-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-neutral-900">EduPay</h1>
            <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">pro</span>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar
