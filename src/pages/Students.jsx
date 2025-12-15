import React from 'react'
import { 
  Users, 
  CheckCircle, 
  Plus, 
  UserPlus, 
  GraduationCap,
  Download
} from 'lucide-react'

const Students = () => {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Students</h1>
            <p className="text-neutral-600 mt-1">Manage student records and information</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Filter by:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Grades</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Status:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Students</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Graduated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Total Students</p>
                <p className="text-2xl font-bold text-neutral-900">1,845</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Active Students</p>
                <p className="text-2xl font-bold text-neutral-900">1,732</p>
              </div>
              <div className="w-12 h-12 bg-accent-green rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">New Enrollments</p>
                <p className="text-2xl font-bold text-neutral-900">47</p>
              </div>
              <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Graduated</p>
                <p className="text-2xl font-bold text-neutral-900">113</p>
              </div>
              <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Student Records</h3>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-primary text-white text-sm rounded-md">All</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Grade 9</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Grade 10</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Grade 11</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Grade 12</button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-200">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Parent Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-neutral-200">
                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Sarah Johnson</div>
                        <div className="text-sm text-neutral-500">sarah.johnson@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">STU-2024-001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 10-A</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">+1 (555) 123-4567</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Active</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Delete</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Michael Brown</div>
                        <div className="text-sm text-neutral-500">michael.brown@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">STU-2024-002</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 11-B</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">+1 (555) 234-5678</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Active</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Delete</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Emma Davis</div>
                        <div className="text-sm text-neutral-500">emma.davis@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">STU-2024-003</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 9-A</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">+1 (555) 345-6789</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">Pending</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Delete</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">James Wilson</div>
                        <div className="text-sm text-neutral-500">james.wilson@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">STU-2024-004</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 12-A</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">+1 (555) 456-7890</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">Active</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Delete</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Olivia Martinez</div>
                        <div className="text-sm text-neutral-500">olivia.martinez@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">STU-2024-005</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">Grade 10-B</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">+1 (555) 567-8901</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">Inactive</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Delete</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-neutral-500">
                Showing 1 to 5 of 1,845 students
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Previous</button>
                <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">1</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">2</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">3</button>
                <span className="px-2 text-sm text-neutral-500">...</span>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">369</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Students
