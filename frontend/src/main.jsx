import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
const API = import.meta.env.VITE_API_URL;
function App(){
  const [items,setItems]=useState([]);
  const [name,setName]=useState('');
  const [description,setDescription]=useState('');
  const [editId,setEditId]=useState(null);
  const load=()=>fetch(API+'/items').then(r=>r.json()).then(setItems);
  useEffect(()=>{load();},[]);
  const save=async()=>{
    const method=editId?'PUT':'POST';
    const url=editId?API+'/items/'+editId:API+'/items';
    await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify({name,description})});
    setName('');setDescription('');setEditId(null);load();
  };
  const edit=(it)=>{setEditId(it.id);setName(it.name);setDescription(it.description||'');};
  const del=async(id)=>{await fetch(API+'/items/'+id,{method:'DELETE'});load();};
  return <div style={{fontFamily:'sans-serif',maxWidth:600,margin:'40px auto'}}>
    <h1>mk-cloud - Felix Aprillino C</h1>
    <input placeholder="Nama" value={name} onChange={e=>setName(e.target.value)} />
    <input placeholder="Deskripsi" value={description} onChange={e=>setDescription(e.target.value)} />
    <button onClick={save}>Save</button>
    <ul>{items.map(it=><li key={it.id}>{it.name} - {it.description} <button onClick={()=>edit(it)}>Edit</button> <button onClick={()=>del(it.id)}>Delete</button></li>)}</ul>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
