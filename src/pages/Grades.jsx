import React from 'react'
import { 
  BookOpen, 
  TrendingUp, 
  Users, 
  Award, 
  Plus, 
  Download, 
  Filter,
  Search
} from 'lucide-react'

const Grades = () => {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Grades</h1>
            <p className="text-neutral-600 mt-1">Manage student grades and academic performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Grade:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Grades</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-600">Subject:</span>
              <select className="border border-neutral-300 rounded-md px-3 py-1 text-sm">
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Science</option>
                <option>English</option>
                <option>History</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Grade Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Average Grade</p>
                <p className="text-2xl font-bold text-neutral-900">85.2%</p>
                <p className="text-sm text-accent-green">+2.3% from last term</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Top Performers</p>
                <p className="text-2xl font-bold text-neutral-900">47</p>
                <p className="text-sm text-accent-green">Students with A+</p>
              </div>
              <div className="w-12 h-12 bg-accent-green rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Improvement Rate</p>
                <p className="text-2xl font-bold text-neutral-900">78%</p>
                <p className="text-sm text-accent-yellow">Students improved</p>
              </div>
              <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">Total Students</p>
                <p className="text-2xl font-bold text-neutral-900">1,845</p>
                <p className="text-sm text-primary">Active students</p>
              </div>
              <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Grade Management Actions */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Grade Management</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-all flex items-center justify-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Grade</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Export Grades</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filter Grades</span>
            </button>
            <button className="border border-neutral-300 text-neutral-700 px-6 py-3 rounded-md hover:bg-neutral-50 transition-all flex items-center justify-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Search Students</span>
            </button>
          </div>
        </div>

        {/* Grade Filters */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Grade Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Subject</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Science</option>
                <option>English</option>
                <option>History</option>
                <option>Geography</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Grade Level</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Grades</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Term</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Terms</option>
                <option>Term 1</option>
                <option>Term 2</option>
                <option>Term 3</option>
                <option>Term 4</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Grade Range</label>
              <select className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>All Grades</option>
                <option>A+ (90-100)</option>
                <option>A (80-89)</option>
                <option>B (70-79)</option>
                <option>C (60-69)</option>
                <option>D (50-59)</option>
                <option>F (Below 50)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Student Grades Table */}
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Student Grades</h3>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-primary text-white text-sm rounded-md">All</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Mathematics</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">Science</button>
                <button className="px-3 py-1 text-neutral-500 text-sm hover:text-neutral-700">English</button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-200">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Mathematics</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Science</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">English</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">History</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Average</th>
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
                        <div className="text-sm text-neutral-500">Grade 10-A</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">92</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">88</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">85</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">90</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-bold text-neutral-900">88.75</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Michael Brown</div>
                        <div className="text-sm text-neutral-500">Grade 11-B</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">78</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">B+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">82</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A-</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">75</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">80</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A-</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-bold text-neutral-900">78.75</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600">B+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
                    </div>
                  </td>
                </tr>

                <tr className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Student photo" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">Emma Davis</div>
                        <div className="text-sm text-neutral-500">Grade 9-A</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">95</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">92</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">88</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-neutral-900">90</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-bold text-neutral-900">91.25</span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">A+</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-primary hover:text-primary-dark">View</button>
                      <button className="text-neutral-500 hover:text-neutral-700">Edit</button>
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
                Showing 1 to 3 of 1,845 students
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Previous</button>
                <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">1</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">2</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">3</button>
                <span className="px-2 text-sm text-neutral-500">...</span>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">615</button>
                <button className="px-3 py-1 text-sm text-neutral-500 hover:text-neutral-700">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Grades
