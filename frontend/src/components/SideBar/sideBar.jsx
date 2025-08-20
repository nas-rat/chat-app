import React from 'react'
import SearchBar from './searchInput'
import Conversations from './Conversations'
import LogoutButton from './Logout'

const SideBar = () => {
  return (
    <div className='border-r border-slate-500 p-4  flex flex-col'>
        <SearchBar/>
        <div className='divider px-3'></div>
        <Conversations/>
        <LogoutButton/> 
    </div>
  )
}

export default SideBar


/*
import React from 'react'
import SearchBar from './searchInput'
import Conversations from './conversations'
import LogoutButton from './Logout'

const SideBar = () => {
  return (
    <div className='border-r border-slate-500 p-4  flex flex-col'>
        <SearchBar/>
        <div className='divider px-3'></div>
        <Conversations/>
        <LogoutButton/> 
    </div>
  )
}

export default SideBar

*/