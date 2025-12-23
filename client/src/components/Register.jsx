import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Register = () => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [profileImageUrl,setProfileImageUrl] = useState('')
    const [image,setImage] = useState();
    const {setShowRegister,backendUrl,setUser,setToken} = useContext(AppContext)
    const onClickHandler=()=>{
        
        setShowRegister(false);
        
    }
    const registerHandler=async()=>{

        if(!image){
            toast.error("Please select an image");
            return;
        }

        const formData = new FormData();
        formData.append("image",image);

        try {
            const response = await axios.post(backendUrl+'/api/auth/upload-image',formData);

            const imageUrl = response.data.imageUrl

            console.log(imageUrl)

            const {data} = await axios.post(backendUrl+'/api/auth/register',{name,email,password,profileImageUrl:imageUrl})

            console.log(data)
            localStorage.setItem('user',JSON.stringify(data))
            setUser(data)
            
            setShowRegister(false);

            toast.info(`Please check your ${email} & verify now`)
            
            
        } catch (error) {
            console.log(error)
        }
        
        

    }
  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md'>
        <div className='relative flex flex-col items-center justify-center gap-4  h-100 w-100 bg-white rounded-xl p-20'>
            <div onClick={onClickHandler} className='absolute right-2 top-2 rounded-full bg-rose-600 h-6 w-6 flex items-center justify-center cursor-pointer'>
                <p className='text-white hover:text-black'>x</p>
            </div>
            
            <h1 className='font-bold text-2xl'>Register</h1>

            <input onChange={e=>setName(e.target.value)} value={name} className='p-2 border rounded' type="text" placeholder='Enter your name' required />
            <input onChange={e=>setEmail(e.target.value)} value={email} className='p-2 border rounded' type="email" placeholder='Enter your email' required />
            <input onChange={e=>setPassword(e.target.value)} value={password} className='p-2 border rounded' type="password" placeholder='Enter your password' required/>
            <div className='border p-2 rounded'>
                <input type="file" onChange={(e)=>setImage(e.target.files[0])} />
            </div>
            
            <button  onClick={registerHandler} className='bg-rose-600 p-2 rounded text-white cursor-pointer'>Register</button>

        </div>
    </div>
  )
}

export default Register