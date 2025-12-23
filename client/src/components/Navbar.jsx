import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { Navigate, useNavigate } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { MdOutlineVerified, MdVerified } from 'react-icons/md';
import axios from 'axios';
import { toast } from 'react-toastify';

const Navbar = () => {

    const {token,user,setShowLogin,logout,setShowRegister,backendUrl} = useContext(AppContext);


    const navigate = useNavigate()

    const ResendVerificationEmail=async()=>{
        try {
            await axios.post(backendUrl+`/api/auth/resend-verification`,{email:user.email})
            toast.info(`Mail resend successfully`)
        } catch (error) {
            console.log(error)
        }
    }

    // useEffect(()=>{

    // },[])
    const [visible,setVisible] = useState('hidden')
    const showDetails =(visble)=>{
        if(visble === 'hidden'){
            setVisible('block')
        }
        else{
            setVisible('hidden')
        }
    }


  return (
    <div className=' relative h-1/15 flex flex-col justify-center items-center content-center'>
        <div className='w-9/10 h-full flex justify-between items-center p-2 border-2 border-black/20 rounded-xl bg-white'>
            {/* left side */}
            <div className=''>
                <button onClick={()=>navigate('/')} className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>
                    Home
                </button>
            </div>
            {/* Middle side */}
            {
                user?
                <div className='flex gap-1'>
                    <button onClick={()=>navigate('/resumes')} className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Resumes</button>
                    {/* <button onClick={()=>navigate('/editor')} className='p-2 bg-black rounded-md text-white '>Editor</button> */}
                </div>
                :
                <div>

                </div>
            }
            
            {/* right side */}
            {
                !user  ? 
                <div className=''>
                    <div className='flex gap-2'>
                        <button onClick={()=>setShowLogin(true)} className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Login</button>
                        <button onClick={()=>{setShowRegister(true)}} className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Register</button>
                    </div>
                    
                </div> 
                : 
                <div className='flex items-center justify-center gap-2 '>

                    {
                        user.emailVerified ?
                        <div>
                            
                        </div>
                        :
                        <div className='flex '>
                            <div className='p-2 bg-white rounded'>
                                {user.email}
                            </div>
                            <button onClick={ResendVerificationEmail} className='cursor-pointer p-2 bg-purple-700 text-white rounded '>
                                Resend email & Verify Now
                            </button>
                            
                        </div>

                    }
                    <div className="relative group">
                        <img onClick={()=>showDetails(visible)}
                            className="h-12 w-12 rounded-full border-2 border-rose-600"
                            src={user.profileImageUrl}
                            alt=""
                        />

                        <div className={`${visible} absolute top-14 left-[-60px] z-50 text-rose-600 bg-white h-50 w-50 flex flex-col items-center justify-center transition p-5 rounded-xl border-2 border-black/20 `}>
                            <h1 className='inset-0 inline-flex items-center text-2xl bg-white px-1 rounded '>{(user.name)} <MdVerified  className=' text-rose-600  rounded-md' size={20} /></h1>
                            <p className='bg-rose-600 p-2 text-white rounded'>{user.subscriptionPlan}</p>
                            <hr className="border-t border w-full h-0 border-rose-600 my-4" />

                            <button onClick={logout} className='cursor-pointer text-rose-600  hover:bg-rose-600 p-2 rounded-md hover:text-white'>Logout</button>
                        </div>
                    </div>

                    
                    
                </div>
            }
            
        </div>
    </div>
  )
}

export default Navbar