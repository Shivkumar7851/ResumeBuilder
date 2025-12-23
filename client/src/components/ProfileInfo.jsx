import axios from 'axios'
import React, { useContext, useRef, useState } from 'react'
import { BiUpload } from 'react-icons/bi'
import { FaDeleteLeft } from 'react-icons/fa6'
import { MdDeleteForever, MdPerson } from 'react-icons/md'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const ProfileInfo = ({resume,setResume}) => {

    const fileRef = useRef(null)
    const [profileImg,setProfileImage] = useState(null)
    const {backendUrl} = useContext(AppContext)

    const handleFileChange=async(e)=>{
        const file = e.target.files[0];
        
        const formData = new FormData();
        formData.append("image",file);

        try {

            console.log(backendUrl)

            const response = await axios.post(backendUrl+'/api/auth/upload-image',formData);

            console.log(response.data.imageUrl)

            setResume(prev=>({
                ...prev,
                profileInfo:{
                    ...prev.profileInfo,
                    profilePreviewUrl:response.data.imageUrl
                }
            }))
            
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.errors)
        }



    }


  return (
    <form className='border shadow-amber-300 w-full h-full  gap-2 rounded flex-col items-center content-center '>
      
      <div className='p-2 border m-2 rounded'>
          <p>Personal Information</p>
          <div className=' rounded flex flex-col content-center justify-center items-center py-5 w-full'>
            {
                resume.profileInfo.profilePreviewUrl?
                <div className='relative w-40 h-40 flex justify-center items-center'>
                    <div className='h-30 w-30 rounded-full overflow-hidden border-2 border-pink-500'>
                        <img className='h-full ' src={resume.profileInfo.profilePreviewUrl || ''} alt="" />
                    </div>
                    <div onClick={()=>{setResume(prev=>({
                ...prev,
                profileInfo:{
                    ...prev.profileInfo,
                    profilePreviewUrl:null
                }}));fileRef.current.value = null}} className=' absolute bottom-5 right-5 '>
                        <MdDeleteForever size={30} className='fill-red-500 cursor-pointer hover:fill-red-800' />
                    </div>
                    
                    
                    
                </div>

                :
                <div onClick={()=>fileRef.current.click()} type='file' className='cursor-pointer border h-30 w-30  rounded-full border-pink-500'>
                    <div className=' w-full h-full flex flex-col justify-center items-center'>
                        <MdPerson className='fill-pink-500' size={40}/>
                        <BiUpload className='fill-pink-500' size={40}/>
                    </div>
                    
                    
                </div>
            }
            <input type='file' accept='image/*' ref={fileRef} onChange={handleFileChange}  hidden/> 
            
          </div>
      </div>
      <div className='grid grid-cols-2 border p-2 m-2 rounded gap-3'>
          <div>
            <p>Full Name</p>
            <input value={resume.profileInfo.fullName || ''} onChange={(e)=>setResume(prev=>({...prev,profileInfo:{...prev.profileInfo, fullName:e.target.value}}))}  className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
          <div>
            <p>Designation</p>
            <input value={resume.profileInfo.designation || ''} onChange={(e)=>setResume(prev=>({...prev,profileInfo:{...prev.profileInfo,designation:e.target.value}}))} className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
      </div>
      <div className='p-2 border m-2 rounded'>
          <p>Summary</p>
          <textarea type="text" className='p-2 border bg-gray-300 w-full rounded' />
      </div>
    </form>
  )
}

export default ProfileInfo