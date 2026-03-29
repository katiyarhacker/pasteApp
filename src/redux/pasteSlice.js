import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const initialState = {
  pastes:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) :[]
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
      state.pastes.push(action.payload)
      localStorage.setItem("pastes",JSON.stringify(state.pastes))
      toast.success("successfull addPaste")
    },

    updateToPastes: (state,action) => {
      const  {id,title,content}=action.payload

      const index= state.pastes.findIndex((item)=> item.id===id)
      if(index !== -1){
        state.pastes[index].title=title
        state.pastes[index].content=content
      }
      localStorage.setItem("pastes",JSON.stringify(state.pastes))
      toast.success("successfull update")
    },

    removeFromPastes: (state, action) => {
     state.pastes=state.pastes.filter((item)=>item.id !==action.payload)
     localStorage.setItem("pastes",JSON.stringify(state.pastes))
     toast.success("successfull remove")
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, removeFromPastes,updateToPastes  } = pasteSlice.actions

export default pasteSlice.reducer