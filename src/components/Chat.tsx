'use client'

import { useChat } from 'ai/react'

import ChatDisplay from './ChatDisplay'

export default function Chat({ conversation }): React.ReactElement {
  const initialMessages =
    conversation
      ?.getConversationMessages()
      .map(({ id, message }) => ({ id, ...message })) ?? []

  console.log(initialMessages)

  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: '/api/beatbrain/chat',
    initialMessages
  })

  return (
    <div>
      <ChatDisplay messages={messages} />

      <form onSubmit={handleSubmit}>
        <label>
          Say something...
          <input value={input} onChange={handleInputChange} />
        </label>
      </form>
    </div>
  )
}
