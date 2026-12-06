import React from 'react'
import { useSession } from '@supabase/auth-helpers-react'

import Login from '../components/Login'
import ChatContainer from '../components/ChatContainer'
import WebPlayer from '../components/WebPlayer'

const HomePage = (): React.ReactElement => {
  const session = useSession()

<<<<<<< Updated upstream
  return (
    <>
      <div className="interface">
        <nav className="navbar">
          <h1>BeatBrain</h1>
          {typeof session !== 'undefined' && session !== null ? (
            <Login size="sm" />
          ) : (
            <></>
          )}
        </nav>
        <div className="container">
          <div className="player">
            {typeof session !== 'undefined' && session !== null ? (
              <WebPlayer />
            ) : (
              <>
                <Login />
              </>
            )}
=======
  const postLogin = async (): Promise<void> => {}

  if (session !== null) {
    return (
      <div className="interface">
        <nav className="navbar">
          <Login afterLogin={postLogin} />
        </nav>
        <div className="container">
          <div className="player">
            <WebPlayer />
          </div>
          <div className="chat">
            <ChatContainer />
>>>>>>> Stashed changes
          </div>
        </div>
      </div>
    </>
  )
}

export default HomePage
