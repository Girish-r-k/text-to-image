import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'


const Logintemp = () => {
  const [state, setState] = useState('Login')
  const {setShowLogin,backendUrl,setToken,setUser}=useContext(AppContext)
 const [name,setName]=useState('')
 const [email,setEmail]=useState('')
 const [password,setPassword]=useState('')

 const onSubmitHandler=async (e)=>{
  e.preventDefault();
  try{
    if(state==='Login'){
     const {data}= await axios.post(backendUrl+'/api/user/login',{email,password})

     if (data.success){
      setToken(data.token)
      setUser(data.user)
      localStorage.setItem('token',data.token)
      setShowLogin(false)


     }else{
      toast.error(data.message)


     }
    }
    else{
      const {data}= await axios.post(backendUrl+'/api/user/register',{name,email,password})

      if (data.success){
       setToken(data.token)
       setUser(data.user)
       localStorage.setItem('token',data.token)
       setShowLogin(false)
 


    }

  }
}
catch(error){
  toast.error(error.message)
}
 } 

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => {

      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className='fixed absolute inset-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <form onSubmit={onSubmitHandler} className='relative bg-white p-8 rounded-xl shadow-lg w-[90%] max-w-md'>
        <h1 className='text-2xl font-semibold mb-2'>{state}</h1>

        <p className='text-gray-600 mb-6'>
          Welcome back! Please sign in to continue
        </p>

        {state !== 'Login' && (
          <div className='flex items-center gap-3 border border-gray-300 rounded-md px-3 py-2 mb-4'>
            <img
              src={assets.user_icon}
              alt='User'
              className='w-5 h-5'
            />
            <input onChange={e=> setName(e.target.value)} value={name}
              type='text'
              placeholder='Full Name'
              required
              className='w-full outline-none'
            />
          </div>
        )}

        <div className='flex items-center gap-3 border border-gray-300 rounded-md px-3 py-2 mb-4'>
          <img
            src={assets.email_icon}
            alt='Email'
            className='w-5 h-5'
          />
          <input
          onChange={e=> setEmail(e.target.value)} value={email}
            type='email'
            placeholder='Email ID'
            required
            className='w-full outline-none'
          />
        </div>

        <div className='flex items-center gap-3 border border-gray-300 rounded-md px-3 py-2 mb-4'>
          <img
            src={assets.lock_icon}
            alt='Password'
            className='w-5 h-5'
          />
          <input
          onChange={e=> setPassword(e.target.value)} value={password}
            type='password'
            placeholder='Password'
            required
            className='w-full outline-none'
          />
        </div>

        {state === 'Login' && (
          <p className='text-sm text-blue-600 my-4 cursor-pointer'>
            Forgot Password?
          </p>
        )}

        <button
          type='submit'
          className='bg-blue-600 w-full text-white py-2 rounded-full'
        >
          {state === 'Login' ? 'Login' : 'Create Account'}
        </button>

        {state === 'Login' ? (
          <p className='text-center mt-4'>
            Don't have an account?{' '}
            <span
              onClick={() => setState('Sign Up')}
              className='text-blue-600 cursor-pointer'
            >

              Sign Up
            </span>
          </p>
        ) : (
          <p className='text-center mt-4'>
            Already have an account?{' '}
            <span
              onClick={() => setState('Login')}
              className='text-blue-600 cursor-pointer'
            >
              Login
            </span>
          </p>
        )}

        <img onClick={()=>setShowLogin(false)}
          src={assets.cross_icon}
          alt='Close'
          className='absolute top-5 right-5 cursor-pointer w-4'
        />
      </form>
    </div>
  )
}

export default Logintemp;