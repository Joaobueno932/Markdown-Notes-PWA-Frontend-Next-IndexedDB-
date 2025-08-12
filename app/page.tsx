'use client'
import { useEffect, useState } from 'react'
import { set as idbSet, get as idbGet } from 'idb-keyval'
import { marked } from 'marked'
export default function Page(){
  const [text, setText] = useState('# Minhas notas')
  const [html, setHtml] = useState('')
  useEffect(()=>{ idbGet('notes').then(v=> v && setText(v as string)) },[])
  useEffect(()=>{ setHtml(marked.parse(text)); idbSet('notes', text) },[text])
  const exportFile = ()=> {
    const blob = new Blob([text], { type:'text/markdown' })
    const url = URL.createObjectURL(blob); const a = document.createElement('a')
    a.href = url; a.download='notes.md'; a.click()
  }
  const importFile = (f:File)=> f.text().then(setText)
  return <main style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, padding:16}}>
    <section>
      <h3>Editor</h3>
      <textarea value={text} onChange={e=>setText(e.target.value)} style={{width:'100%', height:420}}/>
      <div style={{marginTop:8}}>
        <button onClick={exportFile}>Exportar</button>
        <input type='file' accept='.md' onChange={e=> e.target.files && importFile(e.target.files[0])} style={{marginLeft:8}}/>
      </div>
    </section>
    <section>
      <h3>Preview</h3>
      <div dangerouslySetInnerHTML={{__html: html}} style={{background:'#fff', padding:12, minHeight:420}}/>
    </section>
  </main>
}
