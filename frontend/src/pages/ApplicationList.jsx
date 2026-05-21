import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'

export default function ApplicationList(){
  const [apps, setApps] = useState([])

  useEffect(()=>{
    fetch('http://127.0.0.1:8000/api/applications/')
      .then(r=>r.json())
      .then(setApps)
  },[])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Applications</h2>
      </div>
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="text-left text-sm text-gray-600 border-b">
              <tr>
                <th className="px-4 py-3">Tracking</th>
                <th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {apps.map(a=> (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{a.tracking_number}</td>
                  <td className="px-4 py-3">{a.applicant_name}</td>
                  <td className="px-4 py-3">{a.company_name}</td>
                  <td className="px-4 py-3">{a.application_type}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-500">{new Date(a.created_at).toLocaleString()}</td>
                  <td className="px-4 py-3 text-right"><Link to={`/applications/${a.id}`} className="text-blue-600 hover:underline">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({status}){
  const map = {
    'Draft':'bg-gray-100 text-gray-800',
    'Submitted':'bg-blue-100 text-blue-800',
    'Under Review':'bg-yellow-100 text-yellow-800',
    'Need More Information':'bg-orange-100 text-orange-800',
    'Approved':'bg-green-100 text-green-800',
    'Rejected':'bg-red-100 text-red-800',
  }
  const cls = map[status] || 'bg-gray-100 text-gray-800'
  return <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${cls}`}>{status}</span>
}
