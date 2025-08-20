import React from 'react'
import Conversation from './Conversation.jsx'
import useGetConversations from '../../Hooks/useGetConversations.js'
import { getFunEmojis } from '../../utils/emoji.js';

const conversations = () => {

  const { loading, conversations } = useGetConversations();
  console.log(conversations);

  return (
    <div className='py-2 flex flex-col overflow-auto'>

      {conversations.map((conversation, idx) => (
        <Conversation
          key={conversation._id}
          conversation={conversation}
          emoji={getFunEmojis()}
          lastIdx={idx === conversations.length - 1}
        />
      ))}


      {loading ? <span className='loading loading-spinner mx-auto'></span> : null}

    </div>
  )
}

export default conversations