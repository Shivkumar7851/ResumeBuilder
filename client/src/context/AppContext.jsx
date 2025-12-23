import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export const AppContext = createContext()

const AppContextProvider = (props)=>{
    const [user,setUser] = useState(null);
    const [token,setToken] = useState('');
    const [showLogin,setShowLogin] = useState(false);
    const [showRegister,setShowRegister] = useState(false);
    const [resumes,setResumes] =useState([]);

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const navigate = useNavigate()

    const currentProfile = async()=>{
        if(!token){
            return 
        }
        try {

            const {data} = await axios.get(backendUrl+'/api/auth/profile',{headers:{Authorization:`Bearer ${token}`}})

            setUser(data)

        } catch (error) {
            console.error(error)
        }

    }

    useEffect(()=>{
        if(token !== null && token !== ''){
            currentProfile()
        }
    },[token])
    useEffect(()=>{

        const storedToken = localStorage.getItem('token')
        console.log(storedToken)
        if(storedToken){
            setToken(storedToken)
            return
        }

        const storedUser = localStorage.getItem('user')
        // localStorage.('user')
        // const storedUser = localStorage.setItem('user','')
        if(storedUser){
            console.log(JSON.parse(storedUser))
            setUser(JSON.parse(storedUser))
            return
        }

        
        return
        
    },[])

    const logout = ()=>{
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken('')
        setUser(null)
        setResumes([])
        navigate('/')
    }


    const value = {user,setUser,token,setToken,backendUrl,showLogin,setShowLogin,logout,showRegister,setShowRegister,resumes,setResumes}

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}
export default AppContextProvider