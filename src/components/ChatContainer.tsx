'use client'

import useBeatBrainChat from '../hooks/useChat'

import Chat from './Chat'

export default function ChatContainer(): React.ReactElement {
  const { ready, conversation } = useBeatBrainChat()

  return ready ? <Chat conversation={conversation} /> : <></>
}
