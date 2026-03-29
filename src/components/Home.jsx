import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const Home = () => {
  const [searchParams]=useSearchParams()
  const pasteId=searchParams.get("pasteId")
  
  const [tags, setTags] = useState('');

  const[title,setTitle]=useState('');
  const[value,setValue]=useState('');

  const dispatch=useDispatch()
  

  const pastes=useSelector((state)=>state.paste.pastes)

  function createPaste(){

    if(!title || !value) return alert("Fill the box")

     const note={
        id: pasteId ? pasteId : Date.now(),
        title,
        value,
        tags: tags.split(",").map(tag => tag.trim()),
        createdAt:new Date().toLocaleString()
      }
      if(pasteId){
        dispatch(updateToPastes(note))
      }
      else{
      dispatch(addToPastes(note));
      }
      
      setTitle("")
      setValue("");
  }
  useEffect(()=>{
    if(pasteId){
      const paste=pastes.find((item)=>item.id==pasteId)
      if(paste){
        setTitle(paste.title)
        setValue(paste.value)
        setTags(paste.tags?.join(", ") || "")
      }
    }
  },[pasteId,pastes])



  return (

    <div>
   <div className='flex flex-row justify-center items-center gap-2  p-4 '>
  <input 
    type="text" 
    className='p-1 rounded-2xl w-[500px] pl-4 border border-black'
    placeholder='enter title here'
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
  />
  <button 
    className='p-2 rounded-2xl bg-black text-white'
    onClick={ createPaste}
  >{pasteId ? "updatepaste":"createpaste"}
  
  </button>
  <input 
    type="text" 
    placeholder="Enter tags (comma separated)"
  className='p-1 rounded-2xl w-[500px] pl-4 border border-black mt-2'
  value={tags}
  onChange={(e)=>setTags(e.target.value)}
  />
</div>
      <div className='mt-8 flex flex-row gap-3 place-content-center '>
        <textarea className='rounded-2xl mt-4 min-w-[600px] min-h-[300px] p-4 border border-black' 
        value={value}
        placeholder='enter content here'
        onChange={(e)=>setValue(e.target.value)}></textarea>
      </div>
    </div>
  )
}

export default Home
