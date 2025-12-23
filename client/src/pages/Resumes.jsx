import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { MdDeleteForever, MdEdit } from 'react-icons/md'
import Editor from './Editor'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ResumePreview from '../components/ResumePreview'
import { IoDuplicate } from 'react-icons/io5'

const Resumes = () => {

    const {backendUrl,token,setToken,resumes,setResumes,user} = useContext(AppContext)
    
    const navigate = useNavigate()


    const getAllResumes = async()=>{
        
        try {
            const {data} = await axios.get(backendUrl+'/api/resumes',{headers:
                {Authorization: `Bearer ${token}`},})
            
            console.log(data);
            setResumes(JSON.parse(JSON.stringify(data)))
            
        } catch (error) {
            console.error(error);
        }
        
    }

    const copyResume = async(resume,title)=>{

        try {
            const {data} =await axios.post(backendUrl+'/api/resumes',{title:`${title} - Copy`},{headers:{Authorization:`Bearer ${token}`}})
    
            console.log(data)
            console.log(data._id)

            await axios.put(backendUrl+`/api/resumes/${data._id}`,resume,{headers:{Authorization:`Bearer ${token}`}})

            getAllResumes();

        } catch (error) {
            console.error(error)
        }

    }

    const deleteResume =async (id)=>{
        
        try {
            const {data} = await axios.delete(backendUrl+`/api/resumes/${id}`,{headers:{Authorization:`Bearer ${token}`}})

            toast.success('Deleted Successfully!')

            getAllResumes(token)

        } catch (error) {
            console.log(error)
        }

    }

    useEffect(()=>{
        
        if(token){
            getAllResumes();
        }
        if(!token){
            setResumes([])
        }
        
    },[token])

    

  return (
    <div className='grid grid-cols-2 p-5 gap-2 '>
        
        {resumes.length === 0 && <p>No resume found</p>}
        {

            resumes.map((resume,index)=>(
                
                <div key={index} className='relative border rounded-xl p-2 bg-sky-300'>
                    <div  className='absolute right-0 top-0 p-2 flex '>
                        <IoDuplicate onClick={()=>copyResume(resume,resume.title)} size={30}  />
                        <MdEdit onClick={()=>navigate(`/editor/${resume._id}`)} size={30}/>
                        <MdDeleteForever onClick={()=>deleteResume(resume._id)} size={30} />
                    </div>
                    {

                        <ResumePreview resume={resume} />

                        // Object.entries(resume).map(([key,value])=>(
                        //     <p key={key}>
                        //         <strong>{key}</strong>: {String(value)}
                        //     </p>
                        // ))
                    }
                </div>
            ))
        }
        <div className=' flex items-center justify-center'>
            <div onClick={()=>{navigate('/newresume')}}  className="cursor-pointer relative h-40 w-40 text-rose-600">
                <span className="absolute inset-0 flex items-center justify-center text-9xl leading-none rounded-full ">
                    +
                </span>
            </div>
        </div>
    </div>
  )
}

export default Resumes