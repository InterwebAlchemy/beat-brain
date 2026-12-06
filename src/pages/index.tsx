import React from 'react'
<<<<<<< Updated upstream
=======
import { useRouter } from 'next/router'

import { useSession } from '@supabase/auth-helpers-react'

>>>>>>> Stashed changes
import { useSession } from '@supabase/auth-helpers-react'

import Login from '../components/Login'
import WebPlayer from '../components/WebPlayer'

const HomePage = (): React.ReactElement => {
<<<<<<< Updated upstream
  const session = useSession()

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
<<<<<<< Updated upstream
    </>
=======
    )
=======
  const router = useRouter()

  const session = useSession()

  if (typeof session !== 'undefined' && session !== null) {
    router.push('/player').catch((error) => {
      console.error(error)
    })
>>>>>>> Stashed changes
  }

  return (
    <div className="welcome">
      <h1>Welcome to BeatBrain!</h1>
      <p>
        BeatBrain is a music recommendation algorithm based on "Imaginary
        Computing" that leverages OpenAI's ChatGPT API and LangChain to create
        short playlists of recommended tracks on Spotify.
      </p>
      <p>
        <strong>
          BeatBrain is currently in Alpha Testing and is only available to
          specific testers.
        </strong>
      </p>
      <Login />
      <div className="waitlist">
        <h2>Join the Waitlist</h2>
        <p>
          If you would like to be notified when BeatBrain is available to the
          public, please enter your email address below.
        </p>
        <p>
          <em>Coming soon...</em>
        </p>
      </div>
    </div>
>>>>>>> Stashed changes
  )
}

export default HomePage
