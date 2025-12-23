import React, { useCallback, useContext, useEffect } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import Navbar from './components/Navbar';
import Login from './components/Login';
import { AppContext } from './context/AppContext';
import Register from './components/Register';
import Editor from './pages/Editor';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Resumes from './pages/Resumes';
import NewResume from './pages/NewResume';

const App = () => {
  const {showLogin,user,showRegister} = useContext(AppContext)
  
  
  return (
    
    <div className=' min-h-screen w-screen flex-col justify-center p-5 bg-gray-100'>

      <ToastContainer position='top-right'/>
      < Navbar/>

      {showLogin  && <Login/>}
      {showRegister && <Register/>}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/editor/:id' element={<Editor/>}/>
        <Route path='/resumes' element={<Resumes/>} />
        <Route path='/newresume' element={<NewResume/>} />

      </Routes>
      
      
    </div>
  )
}

export default App