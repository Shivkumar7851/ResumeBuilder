import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { MdEdit } from 'react-icons/md'
import { PiLinkedinLogo } from 'react-icons/pi'

import ContactInfo from '../components/ContactInfo'
import ProfileInfo from '../components/profileInfo'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'
import ResumePreview from '../components/ResumePreview'

const Editor = () => {


    const isFirstLoad = useRef(true)

    const {id} = useParams()
    const {backendUrl,token} = useContext(AppContext)

    const [form,setForm] = useState('')

    const [resume,setResume] = useState(null)
    const [saving,setSaving] = useState(false)



    const fetchResume = async()=>{
        try {
            console.log(token)
            
            const {data} = await axios.get(backendUrl+`/api/resumes/${id}`,{headers:{Authorization:`Bearer ${token}`}})

            setResume(data)

            // setTitle(data.title)

        } catch (error) {
            console.log(error)
        }
    }

    const autoSave =async(updatedResume)=>{

        try {
            setSaving(true)
            await axios.put(backendUrl+`/api/resumes/${id}`,updatedResume,{headers:{Authorization:`Bearer ${token}`}})

            setSaving(false)

        } catch (error) {
            
            console.log(error)
            setSaving(false)
        }

    }

    useEffect(()=>{
        if(id&&token){
            fetchResume()
        }
        
    },[id,token])
    
    
    useEffect(()=>{
        if(!resume) return

        if (isFirstLoad.current) {
            isFirstLoad.current = false
            return
        }
        
        const timeout = setTimeout(()=>{
            autoSave(resume)
        },800)

        return ()=>clearTimeout(timeout)
        
    },[resume])
    
    if(!resume) return null
    
    const {title} = resume
    
    

  return (
    
    
    <div className='flex flex-col gap-2  p-4 w-9/10 m-auto '>

        <p className="text-xs text-gray-500">
        {saving ? 'Saving...' : 'All changes saved ✓'}
        </p>


        <div className='h-1/15 border p-2 rounded'>
            <p>{title}</p>
        </div>

        <div className='flex gap-2 h-full w-full'>
            {/* left side */}
            <div className='w-1/2'>
                <div>
                    {
                        form === 'profileInfo' && <ProfileInfo resume={resume} setResume={setResume}  />
                    }
                    {
                        form === 'contactInfo' && <ContactInfo resume={resume} setResume={setResume} />
                    }
                </div>
                <div className=' flex justify-center gap-4 p-2'>
                    <button className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Previous</button>
                    <div className='flex gap-5 text-white'>
                        <p className='bg-rose-600 rounded-full p-1 cursor-pointer' onClick={()=>setForm('contactInfo')}></p>
                        <p className='bg-rose-600 rounded-full p-1 cursor-pointer' onClick={()=>setForm('profileInfo')}></p>
                        <p className='bg-rose-600 rounded-full p-1 cursor-pointer' onClick={()=>setForm()}></p>
                        <p className='bg-rose-600 rounded-full p-1 cursor-pointer' onClick={()=>setForm()}></p>
                        <p className='bg-rose-600 rounded-full p-1 cursor-pointer' onClick={()=>setForm()}></p>
                    </div>
                    <button className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Next</button>
                </div>
            </div>
            {/* Right Side */}
            <div className='w-1/2 bg-sky-300 rounded'>
                    <ResumePreview resume={resume} />
            </div>
        </div>

        
        

    </div>
    
  )
}

export default Editor