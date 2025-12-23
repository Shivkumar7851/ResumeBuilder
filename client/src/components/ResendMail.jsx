import React, { useContext } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const ResendMail = ({ setResendMail, setShowLogin,email }) => {

  const { backendUrl } = useContext(AppContext)

  const ResendVerificationEmail = async (e) => {
    e.preventDefault()

    try {
      await axios.post(
        backendUrl + '/api/auth/resend-verification',
        { email }
      )

      toast.info('Mail resent successfully')
      setResendMail(false)
      setShowLogin(false)

    } catch (error) {
      toast.error('Failed to resend mail')
      console.error(error)
    }
  }

  return (
    <div>
      <button type='button'
        onClick={ResendVerificationEmail}
        className='bg-blue-600 p-2 rounded text-white'
      >
        Resend Verification Mail
      </button>
    </div>
  )
}

export default ResendMail
