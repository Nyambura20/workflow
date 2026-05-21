import React, {useEffect, useState} from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

export default function ApplicationDetail(){
  const {id} = useParams()
  const [app, setApp] = useState(null)
  const navigate = useNavigate()
  const [showDecisionForm, setShowDecisionForm] = useState(false)
  const [decisionType, setDecisionType] = useState('')
  const [comment, setComment] = useState('')

  useEffect(()=>{
    fetch(`http://127.0.0.1:8000/api/applications/${id}`)
      .then(r=>r.json()).then(setApp)
  },[id])

  if(!app) return <div className="text-center py-8">Loading...</div>

  function startReview(){
    fetch(`http://127.0.0.1:8000/api/applications/${id}/start-review`, {method:'POST'})
      .then(r=>r.json()).then(setApp)
  }

  function openDecisionForm(dec){
    if(dec === 'Approved'){
      // approve immediately without comment
      fetch(`http://127.0.0.1:8000/api/applications/${id}/decision`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({decision:dec, reviewer_comment: ''})})
        .then(r=>r.json()).then(setApp)
      return
    }
    setDecisionType(dec)
    setComment('')
    setShowDecisionForm(true)
  }

  function submitDecision(e){
    e.preventDefault()
    if((decisionType === 'Need More Information' || decisionType === 'Rejected') && !comment){ alert('Comment required'); return }
    fetch(`http://127.0.0.1:8000/api/applications/${id}/decision`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({decision:decisionType, reviewer_comment:comment})})
      .then(r=>r.json()).then(res=>{ setApp(res); setShowDecisionForm(false) })
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold">Application {app.tracking_number}</h2>
          <div className="mt-2 text-sm text-gray-700">
            <div><strong>Applicant:</strong> {app.applicant_name} ({app.applicant_email})</div>
            <div><strong>Company:</strong> {app.company_name}</div>
            <div><strong>Type:</strong> {app.application_type}</div>
            <div className="mt-2"><strong>Status:</strong> <StatusBadge status={app.status} /></div>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-700">Description</h3>
        <div className="mt-2 text-gray-800 whitespace-pre-wrap">{app.description}</div>
      </div>
      <div className="mt-6">
        {app.status === 'Draft' && (
          <div className="flex items-center gap-3">
            <Link to={`/edit/${app.id}`} className="bg-white border px-3 py-2 rounded shadow">Edit</Link>
            <button onClick={()=>{ fetch(`http://127.0.0.1:8000/api/applications/${id}/submit`, {method:'POST'})
              .then(r=>r.json()).then(setApp)
            }} className="bg-blue-600 text-white px-3 py-2 rounded">Submit</button>
          </div>
        )}
        {app.status === 'Submitted' && (
          <button onClick={startReview} className="bg-yellow-500 text-white px-3 py-2 rounded">Start Review</button>
        )}
        {app.status === 'Under Review' && (
          <div className="flex items-center gap-3">
            <button onClick={()=>openDecisionForm('Approved')} className="bg-green-600 text-white px-3 py-2 rounded">Approve</button>
            <button onClick={()=>openDecisionForm('Need More Information')} className="bg-orange-500 text-white px-3 py-2 rounded">Need More Info</button>
            <button onClick={()=>openDecisionForm('Rejected')} className="bg-red-600 text-white px-3 py-2 rounded">Reject</button>
          </div>
        )}
        {app.status === 'Need More Information' && (
          <div className="flex items-center gap-3">
            <Link to={`/edit/${app.id}`} className="bg-white border px-3 py-2 rounded">Edit</Link>
            <button onClick={()=>{ fetch(`http://127.0.0.1:8000/api/applications/${id}/submit`, {method:'POST'})
              .then(r=>r.json()).then(setApp)
            }} className="bg-blue-600 text-white px-3 py-2 rounded">Resubmit</button>
          </div>
        )}
      </div>
      {app.reviewer_comment && (
        <div className="mt-6">
          <h3 className="text-sm font-medium">Reviewer comment</h3>
          <div className="mt-1 p-3 bg-gray-50 rounded border text-sm whitespace-pre-wrap">{app.reviewer_comment}</div>
        </div>
      )}

      {showDecisionForm && (
        <div className="mt-6 bg-white p-4 border rounded">
          <h3 className="text-sm font-medium mb-2">{decisionType}</h3>
          <form onSubmit={submitDecision} className="space-y-2">
            <div>
              <label className="block text-sm text-gray-700">Comment</label>
              <textarea value={comment} onChange={e=>setComment(e.target.value)} className="mt-1 block w-full border-gray-200 rounded-md p-2" />
            </div>
            <div className="flex items-center gap-2">
              <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Submit decision</button>
              <button type="button" onClick={()=>setShowDecisionForm(false)} className="bg-white border px-3 py-1 rounded">Cancel</button>
            </div>
          </form>
        </div>
      )}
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
  return <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${cls}`}>{status}</span>
}
