import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ApplicationList from './pages/ApplicationList'
import ApplicationForm from './pages/ApplicationForm'
import ApplicationDetail from './pages/ApplicationDetail'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="container-max px-6 py-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Workflow Tracker</h1>
          <nav className="space-x-4 text-sm">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Applications</Link>
            <Link to="/create" className="text-white bg-blue-600 px-3 py-2 rounded-md shadow">New Application</Link>
          </nav>
        </div>
      </header>
      <main className="container-max px-6 py-8">
        <Routes>
          <Route path="/" element={<ApplicationList/>} />
          <Route path="/create" element={<ApplicationForm/>} />
          <Route path="/edit/:id" element={<ApplicationForm editMode/>} />
          <Route path="/applications/:id" element={<ApplicationDetail/>} />
        </Routes>
      </main>
      
    </div>
  )
}
