import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function QnA(){
  const [questions, setQuestions] = useState([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  useEffect(()=> {
    supabase.from('questions').select('*').order('created_at',{ascending:false})
      .then(({data,error})=> { if(error) console.error(error); else setQuestions(data) })
  }, [])

  async function postQuestion(e){
    e.preventDefault()
    const user = supabase.auth.getUser()
    const { error } = await supabase.from('questions').insert([{ title, body }])
    if(error) alert(error.message)
    else {
      setTitle(''); setBody('')
      const { data } = await supabase.from('questions').select('*').order('created_at',{ascending:false})
      setQuestions(data)
    }
  }

  return (
    <div>
      <form onSubmit={postQuestion} className="bg-white p-4 rounded shadow mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Question title" className="w-full p-2 border mb-2"/>
        <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Details" className="w-full p-2 border mb-2"/>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Post Question</button>
      </form>

      <div>
        {questions.map(q=> (
          <div key={q.id} className="bg-white p-3 rounded shadow mb-2">
            <h4 className="font-semibold">{q.title}</h4>
            <p className="text-sm">{q.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
