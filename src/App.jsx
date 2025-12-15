import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Profile from './pages/Profile'
import Payments from './pages/Payments'
import BusTracking from './pages/BusTracking'
import Grades from './pages/Grades'
import Activities from './pages/Activities'
import Notifications from './pages/Notifications'
import Alert from './pages/Alert'
import Attendance from './pages/Attendance'
import Communication from './pages/Communication'
import Exams from './pages/Exams'
import Finance from './pages/Finance'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Teachers from './pages/Teachers'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/bus-tracking" element={<BusTracking />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/alert" element={<Alert />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/teachers" element={<Teachers />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
