import React from 'react'
import GenderCheckBox from './genderCheckBox'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useSignup from '../../Hooks/useSignup.js'

export default function SignUp() {

  const [input, setInput] = useState({
    fullname: '',
    username: '',
    password: '',
    confirmpassword: '',
    gender: '',
  })

  const { loading, signup } = useSignup();

  const handleCheckBoxChange = (gender) => {
    setInput({ ...input, gender });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(input);
  }

  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto' >
      <div className='w-full p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
        <h1 className='text-3xl font-semibold text-center text-gray-300'>
          Signup <span className='text-blue-400' >Chat App</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Fullname</span>
            </label>
          </div>
          <input
            type='text'
            placeholder='Enter fullname'
            className='w-full input input-bordered h-10'
            value={input.fullname}
            onChange={(e) => setInput({ ...input, fullname: e.target.value })} />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Username</span>
            </label>
          </div>
          <input
            type='text'
            placeholder='Enter username'
            className='w-full input input-bordered h-10'
            value={input.username}
            onChange={(e) => setInput({ ...input, username: e.target.value })} />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Password</span>
            </label>
          </div>
          <input
            type='password'
            placeholder='Enter password'
            className='w-full input input-bordered h-10'
            value={input.password}
            onChange={(e) => setInput({ ...input, password: e.target.value })} />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Confirm Password</span>
            </label>
          </div>
          <input
            type='password'
            placeholder='Confirm password'
            className='w-full input input-bordered h-10 mb-2'
            value={input.confirmpassword}
            onChange={(e) => setInput({ ...input, confirmpassword: e.target.value })} />

          <GenderCheckBox onCheckboxChange={handleCheckBoxChange} selectedGender={input.gender} />

          <Link to='/login'
            className='text-sm hover:underline 
            hover:text-blue-600 mt-2 
            inline-block'>Already have an account?
          </Link>

          <div>
            <button className='btn btn-block btn-sm mt-2 border border-slate-700' disabled={loading}>
              {loading ? <span className='loading loading-spinner'></span> : 'Sign up'}
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}

/*
STARTER CODE: 


import React from 'react'
import GenderCheckBox from './genderCheckBox'

export default function SignUp() {
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto' >
      <div className='w-full p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
        <h1 className='text-3xl font-semibold text-center text-gray-300'>
          Signup <span className='text-blue-400' >Chat App</span>
        </h1>

        <form>
          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Fullname</span>
            </label>
          </div>
          <input
            type='text'
            placeholder='Enter fullname'
            className='w-full input input-bordered h-10' />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Username</span>
            </label>
          </div>
          <input
            type='text'
            placeholder='Enter username'
            className='w-full input input-bordered h-10' />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Password</span>
            </label>
          </div>
          <input
            type='password'
            placeholder='Enter password'
            className='w-full input input-bordered h-10' />

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Confirm Password</span>
            </label>
          </div>
          <input
            type='password'
            placeholder='Confirm password'
            className='w-full input input-bordered h-10 mb-2' />

            <GenderCheckBox/>

          <a href='#'
            className='text-sm hover:underline 
            hover:text-blue-600 mt-2 
            inline-block'>Already have an account?
          </a>

          <div>
            <button className='btn btn-block btn-sm mt-2'>Signup</button>
          </div>

        </form>

      </div>
    </div>
  )
}


*/