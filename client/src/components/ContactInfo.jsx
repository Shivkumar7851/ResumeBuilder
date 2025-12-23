import React from 'react'

const ContactInfo = ({resume,setResume}) => {
  return (
    <form className='border shadow-amber-300 w-full h-full  gap-2 rounded flex-col items-center content-center '>
      <h1 className='font-bold text-center'>Contact Information</h1>
      <div className='p-2 border m-2 rounded'>
          <p>Address</p>
          <input value={resume.contactInfo.location || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,location:e.target.value}}))} type="text" className='p-2 border bg-gray-300 w-full rounded' />
      </div>
      <div className='grid grid-cols-2 border p-2 m-2 rounded gap-3'>
          <div>
            <p>Email</p>
            <input value={resume.contactInfo.email || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,email:e.target.value}}))} className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
          <div>
            <p>Phone Number</p>
            <input value={resume.contactInfo.phone || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,phone:e.target.value}}))} className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
          <div>
            <p>LinkedIn</p>
            <input value={resume.contactInfo.linkedIn || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,linkedIn:e.target.value}}))} className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
          <div>
            <p>GitHub</p>
            <input value={resume.contactInfo.github || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,github:e.target.value}}))} className='bg-gray-300 p-2 w-full border rounded' type="text" />
          </div>
      </div>
      <div className='p-2 border m-2 rounded'>
          <p>Portfolio/Website</p>
          <input value={resume.contactInfo.website || ''} onChange={(e)=>setResume(prev=>({...prev,contactInfo:{...prev.contactInfo,website:e.target.value}}))} type="text" className='p-2 border bg-gray-300 w-full rounded' />
      </div>
    </form>
  )
}

export default ContactInfo