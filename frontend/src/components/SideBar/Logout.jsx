import React from 'react'
import { BiLogOut } from "react-icons/bi";
import useLogOut from '../../Hooks/useLogOut.js';

const Logout = () => {

  const { loading, logOut } = useLogOut();

  return (
    <div className='mt-auto'>
      {!loading ? (<button className='w-6 h-6 text-white cursor-pointer' onClick={logOut}>
        <BiLogOut className='w-6 h-6' />
      </button>) : (<span className='loading loading-spinner'></span>)}

    </div>
  )
}

export default Logout