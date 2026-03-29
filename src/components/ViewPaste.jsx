
import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from '../redux/pasteSlice';


const ViewPaste = () => {
        const {id}=useParams()
        const pastes =useSelector((item)=>item.paste.pastes)
        const paste=pastes.find((item)=>item.id == id)
         if (!paste) {
    return <div>Paste not found</div>
  }
  return (
    
    <div>
    <div className='flex flex-row gap-7 place-content-center '>
     <input type="text" className='p-1 rounded-2xl mt-2 w-[66%] pl-4 border-black border'
     placeholder='enter title here'
     disabled
     value={paste.title}
     onChange={(e)=>setTitle(e.target.value)}
      />


      
      </div>
      <div className='mt-8 flex flex-row gap-7 place-content-center'>
        <textarea className='rounded-2xl mt-4 min-w-[500px] p-4 border-solid border' 
        value={paste.value}
        disabled
        placeholder='enter content here'
        onChange={(e)=>setValue(e.target.value)}></textarea>
      </div>
    </div>
  )
}

export default ViewPaste
