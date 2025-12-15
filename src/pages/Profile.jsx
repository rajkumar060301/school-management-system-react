import React from 'react'
import { Edit, Key, Shield, Bell } from 'lucide-react'

const Profile = () => {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">JD</span>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-neutral-900">John Doe</h1>
              <p className="text-neutral-500 mb-2">Administrator</p>
              <p className="text-sm text-neutral-600">john.doe@school.edu</p>
              <p className="text-sm text-neutral-600">+1 (555) 123-4567</p>
            </div>
            <div className="flex space-x-3">
              <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-all flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
              <button className="border border-neutral-300 text-neutral-700 px-4 py-2 rounded-md hover:bg-neutral-50 transition-all flex items-center space-x-2">
                <Key className="w-4 h-4" />
                <span>Change Password</span>
              </button>
            </div>
          </div>
        </div>

        {/* Profile Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                <input type="email" defaultValue="john.doe@school.edu" className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Phone</label>
                <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Department</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option>Administration</option>
                  <option>Academic</option>
                  <option>Finance</option>
                </select>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Account Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Username</label>
                <input type="text" defaultValue="johndoe" className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Role</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option>Administrator</option>
                  <option>Teacher</option>
                  <option>Staff</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Status</label>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Active</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Last Login</label>
                <p className="text-sm text-neutral-600">Today at 9:30 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow-card p-6 mt-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Security Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-neutral-700 mb-2">Two-Factor Authentication</h4>
              <p className="text-sm text-neutral-600 mb-3">Add an extra layer of security to your account</p>
              <button className="bg-accent-green text-white px-4 py-2 rounded-md hover:bg-green-700 transition-all flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Enable 2FA</span>
              </button>
            </div>
            <div>
              <h4 className="font-medium text-neutral-700 mb-2">Login Notifications</h4>
              <p className="text-sm text-neutral-600 mb-3">Get notified when someone logs into your account</p>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="notifications" className="rounded border-neutral-300 text-primary focus:ring-primary" />
                <label htmlFor="notifications" className="text-sm text-neutral-700">Enable notifications</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
