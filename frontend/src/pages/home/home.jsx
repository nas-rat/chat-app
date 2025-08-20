import React from 'react'
import SideBar from '../../components/SideBar/sideBar'
import MessageContainer from '../../components/message/MessageContainer'

export default function Home() {
  return (
    <div className='flex sm:h-[450px] md:h-[500px] rounded-lg
     overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter
     backdrop-blur-lg bg-opacity-0'>

      <SideBar/>
      <MessageContainer/>

    </div>
  )
}
