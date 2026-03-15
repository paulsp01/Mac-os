import React from 'react'
import Window from './Window'
import "./spotify.scss"

const Spotify = ({ windowName, setWindowsState }) => {
  return (
    
    <Window windowName={windowName} setWindowsState={setWindowsState} width="25vw" height='30vw' >
       
            <div className="spotify-window">
               <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
           
    </Window>
  )
}

export default Spotify