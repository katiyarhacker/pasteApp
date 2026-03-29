import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPastes, updateToPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faEye, faTrash, faCopy, faShare } from '@fortawesome/free-solid-svg-icons';

const Paste = () => {
   const [search,setSearch]=useState('');
    const pastes=useSelector((item)=>item.paste.pastes)
    const dispatch=useDispatch();
    const filteredPastes =pastes.filter((paste)=>
      paste.title.toLowerCase().includes(search.toLowerCase()) ||
    paste.value.toLowerCase().includes(search.toLowerCase()) ||
     paste.tags?.some(tag => tag.toLowerCase().includes(searchLower))
    )

    const handleShare = async (paste) => {
  const url = `${window.location.origin}/view/${paste.id}`;

  if (navigator.share) {
    await navigator.share({
      title: paste.title,
      text: paste.value,
      url: url,
    });
  } else {
    navigator.clipboard.writeText(url);
    toast.success("Link copied!");
  }
};

    
    const handleCopy = (text) => {
  navigator.clipboard.writeText(text);
  toast.success("Copied to clipboard!");
};

  return (
    <div className='flex flex-col w-full h-screen items-center  pt-5'>
  
  <div className='flex flex-col w-[100%]  h-[50%] items-center '>
    
    <div className='flex w-[80%] h-[60px] pt-5'>
      <input 
        type="search"
        placeholder='search'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className='w-full h-full px-3 border  rounded-md outline-none focus:ring-2 focus:ring-blue-400'
      />
    </div>

    <div className='flex flex-col w-[100%]  h-[50%] items-center '>
      {filteredPastes.length ===0 ?(
        <p>No pastes found .</p>
      ) :(
        filteredPastes.map((paste)=>(

      <div key={paste.id} className='flex flex-col w-[80%] h-[100px]  mt-10 border '>
        
    <div className='flex justify-between items-start p-2 '>
      
      {/* Left side: Title + Content */}
      <div className='flex flex-col '>
        <h2 className=' font-bold text-lg'>{paste.title}</h2>
        <p className=' text-sm'>{paste.value}</p>
      </div>

      {/* Right side: Buttons */}
  <div className='flex gap-2 pt-2'>
  <button className='px-2 border py-1  rounded flex items-center '  >
    <NavLink 
  to={`/?pasteId=${paste.id}`} 
  
>
  <FontAwesomeIcon icon={faEdit} />
</NavLink>
  </button>

  <button className='px-2 border py-1 rounded flex items-center '>
    <NavLink to={`/pastes/${paste.id}`}>
    <FontAwesomeIcon icon={faEye} /> 
    </NavLink>
  </button>
  <button className='px-2 border py-1  rounded flex items-center '  onClick={() => dispatch(removeFromPastes(paste.id))}>
    <FontAwesomeIcon icon={faTrash} /> 
  </button>
  <button className='px-2 border py-1  rounded flex items-center ' onClick={() => handleCopy(paste.value)}>
    <FontAwesomeIcon icon={faCopy} /> 
  </button>
  <button className='px-2 border py-1  rounded flex items-center '  onClick={() => handleShare(paste)}>
    <FontAwesomeIcon icon={faShare} /> 
  </button>
</div>

    </div>

      </div>
        ))
      )}
      <div className='flex gap-2 mt-2 flex-wrap'>
  {pastes.tags?.map((tag, index) => (
    <span key={index} className='px-2 py-1 text-xs bg-gray-200 rounded'>
      #{tag}
    </span>
  ))}
</div>
    </div>

  </div>

</div>
  )
}

export default Paste
