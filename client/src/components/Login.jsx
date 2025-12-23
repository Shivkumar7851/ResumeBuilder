import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios';
import { toast } from 'react-toastify';
import ResendMail from './ResendMail';

const Login = () => {

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [resendMail,setResendMail] = useState(false)

    const {setUser,setShowLogin,backendUrl,token,setToken} = useContext(AppContext);

    const loginHandler =async ()=>{

        console.log(email)
        console.log(password)

        try {
            const {data} = await axios.post(backendUrl+'/api/auth/login',{email,password})

            console.log(data);

            if(data.token){
                setUser(data)
                setToken(data.token)
                localStorage.setItem('token',data.token)
                setShowLogin(false);
            }

            
            
            // if(data?.token){
                
            //     setShowLogin(false);
            //     localStorage.setItem('user',JSON.stringify(data));
            //     const storedUser = localStorage.getItem("user");
            //     if(storedUser){
            //         setUser(JSON.parse(storedUser));
            //         setToken(storedUser.token)
            //     }

            // }
            
        } catch (error) {
            setResendMail(true);
            toast.error(error.response.data.errors)
            console.error(error.response.data.errors);

            



        }

        

    }

    const onClickHandler = ()=>{
        setShowLogin(false);
    }

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md'>
        
        <form onSubmit={(e) => {
            e.preventDefault();loginHandler();}} className='relative flex flex-col items-center justify-center gap-4  h-100 w-100 bg-white rounded-xl p-20'>
            <div onClick={onClickHandler} className='absolute right-2 top-2 rounded-full bg-rose-600 h-6 w-6 flex items-center justify-center cursor-pointer'>
                <p className='text-white hover:text-black'>x</p>
            </div>
            
            <h1 className='font-bold text-2xl'>Login</h1>
            <input onChange={e=>setEmail(e.target.value)} value={email} className='p-2 border rounded' type="email" placeholder='Enter your email' required />
            <input onChange={e=>setPassword(e.target.value)} value={password} className='p-2 border rounded' type="password" placeholder='Enter your password' required/>
            <button  type='submit' className='bg-rose-600 p-2 rounded text-white cursor-pointer'>login</button>

            {
                resendMail && <ResendMail setResendMail={setResendMail} setShowLogin={setShowLogin} email={email} />
            }

        </form>
    </div>
  )
}

export default Login