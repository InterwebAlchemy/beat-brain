import React from 'react'
<<<<<<< Updated upstream
import { useSession } from '@supabase/auth-helpers-react'
=======
import { useRouter } from 'next/router'

import { useSession } from '@supabase/auth-helpers-react'

import Screen from '../components/Screen'
>>>>>>> Stashed changes

import Login from '../components/Login'
import WebPlayer from '../components/WebPlayer'

const HomePage = (): React.ReactElement => {
<<<<<<< Updated upstream
  const session = useSession()

=======
  const router = useRouter()

  const session = useSession()

  if (typeof session !== 'undefined' && session !== null) {
    router.push('/player').catch((error) => {
      console.error(error)
    })
  }

>>>>>>> Stashed changes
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
          </div>
        </div>
      </div>
    </>
  )
}

export default HomePage
