import axios from 'axios'
import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const NewResume = () => {

    const [title,setTitle] = useState('')
    const {backendUrl,token} = useContext(AppContext)
    const navigate = useNavigate()


    const onClickHandler = async (e)=>{
        e.preventDefault()

        if(!token){
            toast.warn(`You don't have token Verify Email Now!`)
            return
        }


        try {
            const {data} =  await axios.post(backendUrl+'/api/resumes',{title},{headers:{Authorization: `Bearer ${token}`}})

            console.log(data);

            toast.success(`${data.title} created successfully`)

            // const id = JSON.parse(data._id)
            // console.log(id);

            // console.log(`/editor/${data._id}`)

            navigate(`/editor/${data._id}`)

        } catch (error) {
            
            console.log(error)
        }
    }

  return (
    <div className=''>
        <form className='border w-3/4 mx-auto mt-4 p-4 rounded flex flex-col gap-2'>
            <h1>Title</h1>
            <input onChange={(e)=>{setTitle(e.target.value)}} value={title} className='bg-gray-400 p-2 rounded w-full' type="text" placeholder='Enter your Resume title here' />
            <div className='w-full flex items-center justify-center'>
                <button onClick={onClickHandler} className='bg-rose-600 rounded text-white p-2 m-2'>Create</button>
            </div>
        </form>
        
    </div>
  )
}

export default NewResume