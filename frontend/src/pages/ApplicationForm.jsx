import React, {useEffect, useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const TYPES = ['Recordation','Renewal','Change of Ownership','Change of Name','Discontinuation']

export default function ApplicationForm({editMode}){
  const params = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState({applicant_name:'', applicant_email:'', company_name:'', application_type:TYPES[0], description:''})

  useEffect(()=>{
    if(editMode && params.id){
      fetch(`http://127.0.0.1:8000/api/applications/${params.id}`)
        .then(r=>r.json())
        .then(setData)
    }
  },[editMode, params.id])

  function handleChange(e){
    const {name, value} = e.target
    setData(prev=>({...prev, [name]: value}))
  }

  function handleSubmit(e){
    e.preventDefault()
    const url = editMode ? `http://127.0.0.1:8000/api/applications/${params.id}` : 'http://127.0.0.1:8000/api/applications/'
    const method = editMode ? 'PUT' : 'POST'
    fetch(url, {method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)})
      .then(r=>{
        if(!r.ok) return r.json().then(j=>{throw j})
        return r.json()
      })
      .then(res=>{
        navigate(`/applications/${res.id}`)
      }).catch(err=>alert(JSON.stringify(err)))
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">{editMode? 'Edit' : 'Create'} Application</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Applicant name</label>
          <input name="applicant_name" value={data.applicant_name || ''} onChange={handleChange} required className="mt-1 block w-full border-gray-200 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Applicant email</label>
          <input name="applicant_email" value={data.applicant_email || ''} onChange={handleChange} required className="mt-1 block w-full border-gray-200 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Company name</label>
          <input name="company_name" value={data.company_name || ''} onChange={handleChange} required className="mt-1 block w-full border-gray-200 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Application type</label>
          <select name="application_type" value={data.application_type} onChange={handleChange} className="mt-1 block w-full border-gray-200 rounded-md shadow-sm p-2">
            {TYPES.map(t=> <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" value={data.description || ''} onChange={handleChange} className="mt-1 block w-full border-gray-200 rounded-md shadow-sm p-2" />
        </div>
        <div className="flex items-center space-x-3">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md shadow">Save</button>
          {editMode && (
            <button type="button" onClick={()=>{
              fetch(`http://127.0.0.1:8000/api/applications/${params.id}/submit`, {method:'POST'})
                .then(r=>r.json()).then(()=>navigate(`/applications/${params.id}`))
            }} className="bg-blue-600 text-white px-4 py-2 rounded-md shadow">Submit</button>
          )}
          <button type="button" onClick={()=>navigate('/')} className="bg-white border px-4 py-2 rounded-md">Cancel</button>
        </div>
      </form>
    </div>
  )
}
